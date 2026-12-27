import express from 'express';
import http from 'http';
import net from 'net';
import path from 'path';
import tls from 'tls';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

interface SessionProxy {
  enabled: boolean;
  host: string;
  port: number;
  username: string;
  password: string;
}

interface SessionState {
  cookies: Map<string, string>;
  userAgent: string;
  desktopMode: boolean;
  proxy: SessionProxy | null;
  lastUrl: string;
}

const DEFAULT_MOBILE_UA =
  'Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
const DEFAULT_DESKTOP_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const sessions = new Map<string, SessionState>();

function getSession(sid: string): SessionState {
  const safeSid = (sid || 'default').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'default';
  let s = sessions.get(safeSid);
  if (!s) {
    s = {
      cookies: new Map<string, string>(),
      userAgent: DEFAULT_MOBILE_UA,
      desktopMode: false,
      proxy: null,
      lastUrl: 'https://m.facebook.com/login/',
    };
    sessions.set(safeSid, s);
  }
  return s;
}

function isAllowedFacebookHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return (
    h === 'facebook.com' ||
    h.endsWith('.facebook.com') ||
    h === 'fb.com' ||
    h.endsWith('.fb.com') ||
    h === 'fbcdn.net' ||
    h.endsWith('.fbcdn.net') ||
    h === 'fbsbx.com' ||
    h.endsWith('.fbsbx.com') ||
    h === 'messenger.com' ||
    h.endsWith('.messenger.com')
  );
}

function normalizeFbUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (!isAllowedFacebookHost(parsed.hostname)) return null;
    parsed.protocol = 'https:';
    return parsed.toString();
  } catch {
    return null;
  }
}

function buildCookieHeader(jar: Map<string, string>): string {
  const pairs: string[] = [];
  jar.forEach((val, key) => {
    if (val !== undefined && val !== '') {
      pairs.push(`${key}=${val}`);
    }
  });
  return pairs.join('; ');
}

function mergeSetCookies(jar: Map<string, string>, setCookieHeaders: string[]) {
  for (const header of setCookieHeaders) {
    const firstPart = header.split(';')[0];
    const eqIdx = firstPart.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = firstPart.slice(0, eqIdx).trim();
    const val = firstPart.slice(eqIdx + 1).trim();
    if (val === 'deleted' || val === '') {
      jar.delete(name);
    } else {
      jar.set(name, val);
    }
  }
}

function parseRawCookieString(jar: Map<string, string>, raw: string) {
  for (const part of raw.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (name && val) {
      jar.set(name, val);
    }
  }
}

async function fetchViaOptionalProxy(
  targetUrl: string,
  options: {
    method: string;
    headers: Record<string, string>;
    body?: Buffer;
    proxy: SessionProxy | null;
  }
): Promise<{
  status: number;
  headers: Record<string, string | string[]>;
  setCookies: string[];
  body: Buffer;
}> {
  const parsed = new URL(targetUrl);

  if (!options.proxy || !options.proxy.enabled) {
    const res = await fetch(targetUrl, {
      method: options.method,
      headers: options.headers,
      body:
        options.body && options.body.length > 0
          ? new Uint8Array(options.body)
          : undefined,
      redirect: 'manual',
    });
    const setCookies =
      typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
    const headersObj: Record<string, string | string[]> = {};
    res.headers.forEach((v, k) => {
      headersObj[k.toLowerCase()] = v;
    });
    const arrayBuf = await res.arrayBuffer();
    return {
      status: res.status,
      headers: headersObj,
      setCookies,
      body: Buffer.from(arrayBuf),
    };
  }

  // Real HTTP CONNECT tunnel over Node net/tls for user-configured proxy
  const proxy = options.proxy;
  const targetPort = parsed.port ? Number(parsed.port) : 443;

  const socket = await new Promise<net.Socket>((resolve, reject) => {
    const conn = net.connect(proxy.port, proxy.host, () => {
      const authHeader = proxy.username
        ? `Proxy-Authorization: Basic ${Buffer.from(`${proxy.username}:${proxy.password}`).toString('base64')}\r\n`
        : '';
      conn.write(
        `CONNECT ${parsed.hostname}:${targetPort} HTTP/1.1\r\n` +
          `Host: ${parsed.hostname}:${targetPort}\r\n` +
          authHeader +
          `Connection: Keep-Alive\r\n\r\n`
      );
    });
    conn.setTimeout(12000, () => {
      conn.destroy(new Error('Proxy connection timeout'));
    });
    let buffer = '';
    const onData = (chunk: Buffer) => {
      buffer += chunk.toString('latin1');
      const idx = buffer.indexOf('\r\n\r\n');
      if (idx !== -1) {
        conn.removeListener('data', onData);
        const statusLine = buffer.slice(0, buffer.indexOf('\r\n'));
        if (!statusLine.includes(' 200 ')) {
          conn.destroy();
          reject(new Error(`Proxy tunnel failed: ${statusLine}`));
          return;
        }
        resolve(conn);
      }
    };
    conn.on('data', onData);
    conn.on('error', reject);
  });

  const tlsSocket = tls.connect({
    socket,
    servername: parsed.hostname,
  });

  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: parsed.hostname,
        port: targetPort,
        path: parsed.pathname + parsed.search,
        method: options.method,
        headers: {
          ...options.headers,
          Host: parsed.host,
          'Accept-Encoding': 'identity',
        },
        createConnection: () => tlsSocket,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (c: Buffer) => chunks.push(c));
        res.on('end', () => {
          const rawSetCookie = res.headers['set-cookie'];
          const setCookies = Array.isArray(rawSetCookie)
            ? rawSetCookie
            : rawSetCookie
            ? [rawSetCookie]
            : [];
          const headersObj: Record<string, string | string[]> = {};
          for (const [k, v] of Object.entries(res.headers)) {
            if (v !== undefined) headersObj[k.toLowerCase()] = v;
          }
          resolve({
            status: res.statusCode || 200,
            headers: headersObj,
            setCookies,
            body: Buffer.concat(chunks),
          });
        });
      }
    );
    req.on('error', reject);
    if (options.body && options.body.length > 0) {
      req.write(options.body);
    }
    req.end();
  });
}

function resolveAbsoluteUrl(rawRef: string, baseUrl: string): string | null {
  const trimmed = rawRef.trim();
  if (
    !trimmed ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('javascript:') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:')
  ) {
    return null;
  }
  try {
    const resolved = new URL(trimmed, baseUrl);
    if (!isAllowedFacebookHost(resolved.hostname)) return null;
    resolved.protocol = 'https:';
    return resolved.toString();
  } catch {
    return null;
  }
}

function rewriteFacebookHtml(html: string, currentUrl: string, sid: string): string {
  const encSid = encodeURIComponent(sid);

  // Rewrite <a href="..."> to proxy browse route
  let out = html.replace(
    /(<a\b[^>]*?\bhref=)(["'])([^"']*)\2/gi,
    (full, prefix, quote, val) => {
      const abs = resolveAbsoluteUrl(val, currentUrl);
      if (!abs) return full;
      return `${prefix}${quote}/api/fb/browse?sid=${encSid}&url=${encodeURIComponent(abs)}${quote}`;
    }
  );

  // Rewrite <form action="..."> to proxy browse route
  out = out.replace(
    /(<form\b[^>]*?\baction=)(["'])([^"']*)\2/gi,
    (full, prefix, quote, val) => {
      const abs = resolveAbsoluteUrl(val || currentUrl, currentUrl);
      if (!abs) return full;
      return `${prefix}${quote}/api/fb/browse?sid=${encSid}&url=${encodeURIComponent(abs)}${quote}`;
    }
  );

  // Rewrite <img src>, <link href>, <script src> for Facebook assets
  out = out.replace(
    /(<(?:img|script|source)\b[^>]*?\bsrc=)(["'])([^"']*)\2/gi,
    (full, prefix, quote, val) => {
      const abs = resolveAbsoluteUrl(val, currentUrl);
      if (!abs) return full;
      return `${prefix}${quote}/api/fb/asset?sid=${encSid}&url=${encodeURIComponent(abs)}${quote}`;
    }
  );

  out = out.replace(
    /(<link\b[^>]*?\bhref=)(["'])([^"']*)\2/gi,
    (full, prefix, quote, val) => {
      const abs = resolveAbsoluteUrl(val, currentUrl);
      if (!abs) return full;
      return `${prefix}${quote}/api/fb/asset?sid=${encSid}&url=${encodeURIComponent(abs)}${quote}`;
    }
  );

  // Strip integrity attributes because proxied assets may transform encoding
  out = out.replace(/\s+integrity=(["'])[^"']*\1/gi, '');
  // Strip target="_blank" so links stay inside the emulator WebView
  out = out.replace(/\s+target=(["'])_blank\1/gi, '');

  const bridgeScript = `
<script>
(function() {
  var SID = ${JSON.stringify(sid)};
  var CURRENT_FB_URL = ${JSON.stringify(currentUrl)};
  try {
    window.parent.postMessage({ type: 'AUTOFB_URL_CHANGE', url: CURRENT_FB_URL }, '*');
  } catch (e) {}

  document.addEventListener('click', function(ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('/api/fb/')) return;
    try {
      var abs = new URL(href, CURRENT_FB_URL);
      if (abs.hostname.endsWith('facebook.com') || abs.hostname.endsWith('fb.com')) {
        ev.preventDefault();
        window.location.href = '/api/fb/browse?sid=' + encodeURIComponent(SID) + '&url=' + encodeURIComponent(abs.toString());
      }
    } catch (e) {}
  }, true);

  document.addEventListener('submit', function(ev) {
    var form = ev.target;
    if (!form || !form.tagName || form.tagName !== 'FORM') return;
    var act = form.getAttribute('action') || '';
    if (!act.startsWith('/api/fb/browse')) {
      try {
        var abs = new URL(act || CURRENT_FB_URL, CURRENT_FB_URL);
        if (abs.hostname.endsWith('facebook.com') || abs.hostname.endsWith('fb.com')) {
          form.setAttribute('action', '/api/fb/browse?sid=' + encodeURIComponent(SID) + '&url=' + encodeURIComponent(abs.toString()));
        }
      } catch (e) {}
    }
  }, true);

  function toProxyUrl(inputUrl) {
    try {
      if (typeof inputUrl !== 'string') return inputUrl;
      if (inputUrl.startsWith('/api/fb/') || inputUrl.startsWith('data:') || inputUrl.startsWith('blob:')) {
        return inputUrl;
      }
      var abs = new URL(inputUrl, CURRENT_FB_URL);
      if (abs.hostname.endsWith('facebook.com') || abs.hostname.endsWith('fb.com') || abs.hostname.endsWith('fbcdn.net')) {
        var endpoint = abs.hostname.endsWith('fbcdn.net') ? '/api/fb/asset' : '/api/fb/browse';
        return endpoint + '?sid=' + encodeURIComponent(SID) + '&url=' + encodeURIComponent(abs.toString());
      }
    } catch (e) {}
    return inputUrl;
  }

  if (window.fetch) {
    var origFetch = window.fetch;
    window.fetch = function(resource, init) {
      if (typeof resource === 'string') {
        resource = toProxyUrl(resource);
      }
      return origFetch.call(this, resource, init);
    };
  }

  if (window.XMLHttpRequest) {
    var origOpen = window.XMLHttpRequest.prototype.open;
    window.XMLHttpRequest.prototype.open = function(method, url) {
      var args = Array.prototype.slice.call(arguments);
      if (typeof url === 'string') {
        args[1] = toProxyUrl(url);
      }
      return origOpen.apply(this, args);
    };
  }
})();
</script>`;

  if (out.includes('</body>')) {
    return out.replace('</body>', `${bridgeScript}</body>`);
  }
  return out + bridgeScript;
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // 1. Live Facebook Reverse Proxy (GET & POST for real login/signup navigation)
  app.all('/api/fb/browse', async (req, res) => {
    const sid = String(req.query.sid || req.headers['x-fb-session'] || 'default');
    const session = getSession(sid);

    const rawUrl = String(req.query.url || session.lastUrl || 'https://m.facebook.com/login/');
    const targetUrl = normalizeFbUrl(rawUrl) || 'https://m.facebook.com/login/';

    try {
      let currentUrl = targetUrl;
      let method = req.method.toUpperCase();
      let reqBody: Buffer | undefined = undefined;

      if (method === 'POST') {
        const params = new URLSearchParams();
        if (req.body && typeof req.body === 'object') {
          for (const [k, v] of Object.entries(req.body)) {
            if (Array.isArray(v)) {
              v.forEach((item) => params.append(k, String(item)));
            } else if (v !== undefined) {
              params.append(k, String(v));
            }
          }
        }
        reqBody = Buffer.from(params.toString(), 'utf-8');
      }

      // Follow up to 6 redirects manually so we capture every Set-Cookie
      let finalRes: Awaited<ReturnType<typeof fetchViaOptionalProxy>> | null = null;
      for (let hop = 0; hop < 6; hop++) {
        const headers: Record<string, string> = {
          'User-Agent': session.desktopMode ? DEFAULT_DESKTOP_UA : session.userAgent,
          Accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Sec-Fetch-Site': 'none',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Dest': 'document',
          'Upgrade-Insecure-Requests': '1',
        };
        const cookieStr = buildCookieHeader(session.cookies);
        if (cookieStr) {
          headers['Cookie'] = cookieStr;
        }
        if (method === 'POST') {
          headers['Content-Type'] = 'application/x-www-form-urlencoded';
          headers['Origin'] = new URL(currentUrl).origin;
          headers['Referer'] = session.lastUrl || currentUrl;
        }

        const upstream = await fetchViaOptionalProxy(currentUrl, {
          method,
          headers,
          body: reqBody,
          proxy: session.proxy,
        });

        if (upstream.setCookies.length > 0) {
          mergeSetCookies(session.cookies, upstream.setCookies);
        }

        const locationHeader = upstream.headers['location'];
        const location = Array.isArray(locationHeader) ? locationHeader[0] : locationHeader;
        if (
          upstream.status >= 300 &&
          upstream.status < 400 &&
          location
        ) {
          const nextUrl = resolveAbsoluteUrl(location, currentUrl);
          if (nextUrl) {
            currentUrl = nextUrl;
            method = 'GET';
            reqBody = undefined;
            continue;
          }
        }
        finalRes = upstream;
        break;
      }

      if (!finalRes) {
        res.status(502).send('Too many redirects from Facebook.');
        return;
      }

      session.lastUrl = currentUrl;
      const contentTypeHeader = finalRes.headers['content-type'];
      const contentType = Array.isArray(contentTypeHeader)
        ? contentTypeHeader[0]
        : contentTypeHeader || 'text/html; charset=utf-8';

      res.removeHeader('X-Frame-Options');
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'no-store');

      if (contentType.toLowerCase().includes('text/html')) {
        const htmlText = finalRes.body.toString('utf-8');
        const isMetaBlocked =
          htmlText.includes('Sorry, something went wrong') ||
          htmlText.includes('Facebook is not available on this browser');

        if (isMetaBlocked && !session.proxy?.enabled) {
          res.status(200).send(
            `<!doctype html>
            <html lang="bn">
              <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <style>
                  body{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;margin:0;padding:24px 18px 90px;display:flex;align-items:center;justify-content:center;min-height:100vh;box-sizing:border-box;}
                  .card{background:#fff;border:1px solid #E2E8F0;border-radius:20px;padding:22px;max-width:340px;width:100%;text-align:center;box-shadow:0 10px 25px rgba(15,23,42,.06);}
                  .logo{width:52px;height:52px;border-radius:9999px;background:#0866FF;color:#fff;font-size:32px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;}
                  h3{font-size:16px;margin:0 0 8px;color:#0F172A;}
                  p{font-size:12.5px;line-height:1.55;color:#475569;margin:0 0 16px;}
                  .btn{display:block;width:100%;box-sizing:border-box;padding:12px 16px;border-radius:9999px;background:#0866FF;color:#fff;font-weight:700;font-size:13px;text-decoration:none;margin-bottom:10px;}
                  .btn2{display:block;width:100%;box-sizing:border-box;padding:10px 14px;border-radius:9999px;background:#F1F5F9;color:#0F172A;font-weight:600;font-size:12px;text-decoration:none;border:1px solid #CBD5E1;cursor:pointer;}
                </style>
              </head>
              <body>
                <div class="card">
                  <div class="logo">f</div>
                  <h3>সরাসরি রিয়েল Facebook লগইন</h3>
                  <p>সার্ভার প্রক্সি ছাড়া Meta ক্লাউড IP ব্লক করে। রিয়েল অ্যাকাউন্টে লগইন করতে নিচের বাটন থেকে সরাসরি আপনার ফোনের ব্রাউজারে <strong>m.facebook.com</strong> খুলুন, অথবা <strong>Settings → Proxy</strong>-তে রেসিডেন্সিয়াল প্রক্সি যোগ করুন।</p>
                  <a class="btn" href="${targetUrl}" target="_blank" rel="noopener noreferrer">সরাসরি Facebook খুলুন ↗</a>
                  <button class="btn2" type="button" onclick="window.parent.postMessage({type:'AUTOFB_SWITCH_APP_VIEW'},'*')">App WebView-তে ফিরে যান</button>
                </div>
              </body>
            </html>`
          );
          return;
        }

        const rewritten = rewriteFacebookHtml(htmlText, currentUrl, sid);
        res.status(finalRes.status).send(rewritten);
      } else {
        res.status(finalRes.status).send(finalRes.body);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown proxy error';
      res.status(200).send(
        `<!doctype html>
        <html lang="bn">
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <style>
              body{font-family:system-ui,-apple-system,sans-serif;background:#F8FAFC;color:#0F172A;margin:0;padding:24px 18px 90px;display:flex;align-items:center;justify-content:center;min-height:100vh;box-sizing:border-box;}
              .card{background:#fff;border:1px solid #E2E8F0;border-radius:20px;padding:22px;max-width:340px;width:100%;text-align:center;box-shadow:0 10px 25px rgba(15,23,42,.06);}
              .logo{width:52px;height:52px;border-radius:9999px;background:#0866FF;color:#fff;font-size:32px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;}
              h3{font-size:16px;margin:0 0 8px;color:#0F172A;}
              p{font-size:12.5px;line-height:1.55;color:#475569;margin:0 0 16px;}
              .btn{display:block;width:100%;box-sizing:border-box;padding:12px 16px;border-radius:9999px;background:#0866FF;color:#fff;font-weight:700;font-size:13px;text-decoration:none;margin-bottom:10px;}
              .btn2{display:block;width:100%;box-sizing:border-box;padding:10px 14px;border-radius:9999px;background:#F1F5F9;color:#0F172A;font-weight:600;font-size:12px;text-decoration:none;border:1px solid #CBD5E1;cursor:pointer;}
            </style>
          </head>
          <body>
            <div class="card">
              <div class="logo">f</div>
              <h3>সরাসরি রিয়েল Facebook লগইন</h3>
              <p>প্রিভিউ প্রক্সি সংযোগ সীমাবদ্ধ (${msg})। সরাসরি আপনার ফোনের ব্রাউজারে রিয়েল <strong>m.facebook.com</strong>-এ লগইন করতে নিচের বাটন চাপুন, অথবা App WebView ব্যবহার করুন।</p>
              <a class="btn" href="${targetUrl}" target="_blank" rel="noopener noreferrer">সরাসরি Facebook খুলুন ↗</a>
              <button class="btn2" type="button" onclick="window.parent.postMessage({type:'AUTOFB_SWITCH_APP_VIEW'},'*')">App WebView-তে ফিরে যান</button>
            </div>
          </body>
        </html>`
      );
    }
  });

  // 2. Facebook Asset Proxy (CSS / Images / Scripts)
  app.get('/api/fb/asset', async (req, res) => {
    const sid = String(req.query.sid || 'default');
    const session = getSession(sid);
    const targetUrl = normalizeFbUrl(String(req.query.url || ''));
    if (!targetUrl) {
      res.status(400).send('Invalid asset URL');
      return;
    }

    try {
      const headers: Record<string, string> = {
        'User-Agent': session.desktopMode ? DEFAULT_DESKTOP_UA : session.userAgent,
        Accept: '*/*',
        Referer: session.lastUrl || 'https://m.facebook.com/',
      };
      const cookieStr = buildCookieHeader(session.cookies);
      if (cookieStr) headers['Cookie'] = cookieStr;

      const upstream = await fetchViaOptionalProxy(targetUrl, {
        method: 'GET',
        headers,
        proxy: session.proxy,
      });

      const ct = upstream.headers['content-type'];
      const contentType = Array.isArray(ct) ? ct[0] : ct || 'application/octet-stream';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.status(upstream.status).send(upstream.body);
    } catch {
      res.status(502).end();
    }
  });

  // 3. Session Cookie & Config APIs (Real cookie jar inspection & injection)
  app.get('/api/fb/cookies', (req, res) => {
    const sid = String(req.query.sid || 'default');
    const session = getSession(sid);
    const cookieString = buildCookieHeader(session.cookies);
    const uid = session.cookies.get('c_user') || 'Not Found';
    res.json({
      cookieString,
      uid,
      count: session.cookies.size,
      lastUrl: session.lastUrl,
    });
  });

  app.post('/api/fb/cookies', (req, res) => {
    const sid = String(req.body?.sid || req.query.sid || 'default');
    const rawCookies = String(req.body?.cookies || '');
    const session = getSession(sid);
    parseRawCookieString(session.cookies, rawCookies);
    const uid = session.cookies.get('c_user') || 'Not Found';
    res.json({
      ok: true,
      uid,
      cookieString: buildCookieHeader(session.cookies),
      count: session.cookies.size,
    });
  });

  app.post('/api/fb/session-config', (req, res) => {
    const sid = String(req.body?.sid || 'default');
    const session = getSession(sid);
    if (typeof req.body?.userAgent === 'string' && req.body.userAgent.trim()) {
      session.userAgent = req.body.userAgent.trim();
    }
    if (typeof req.body?.desktopMode === 'boolean') {
      session.desktopMode = req.body.desktopMode;
    }
    if (req.body?.proxy !== undefined) {
      session.proxy = req.body.proxy;
    }
    res.json({ ok: true });
  });

  app.post('/api/fb/clear', (req, res) => {
    const sid = String(req.body?.sid || req.query.sid || 'default');
    const session = getSession(sid);
    session.cookies.clear();
    session.lastUrl = 'https://m.facebook.com/login/';
    res.json({ ok: true });
  });

  // 4. Real Live Temp Mail API (Guerrilla Mail live endpoints)
  app.post('/api/tempmail/new', async (_req, res) => {
    try {
      const response = await fetch(
        'https://api.guerrillamail.com/ajax.php?f=get_email_address&ip=127.0.0.1&agent=AutoFbPro',
        { headers: { Accept: 'application/json' } }
      );
      if (!response.ok) {
        throw new Error(`Temp Mail HTTP ${response.status}`);
      }
      const data = (await response.json()) as {
        email_addr?: string;
        sid_token?: string;
      };
      if (!data.email_addr || !data.sid_token) {
        throw new Error('Unexpected Temp Mail API response');
      }
      res.json({
        email: data.email_addr,
        sidToken: data.sid_token,
      });
    } catch (err) {
      res.status(502).json({
        error: err instanceof Error ? err.message : 'Failed to create Temp Mail',
      });
    }
  });

  app.get('/api/tempmail/inbox', async (req, res) => {
    const sidToken = String(req.query.sidToken || '').trim();
    if (!sidToken) {
      res.status(400).json({ error: 'Missing sidToken' });
      return;
    }
    try {
      const response = await fetch(
        `https://api.guerrillamail.com/ajax.php?f=check_email&seq=0&sid_token=${encodeURIComponent(
          sidToken
        )}`,
        { headers: { Accept: 'application/json' } }
      );
      if (!response.ok) {
        throw new Error(`Inbox check failed (HTTP ${response.status})`);
      }
      const data = (await response.json()) as {
        list?: Array<{
          mail_id?: string;
          mail_from?: string;
          mail_subject?: string;
          mail_excerpt?: string;
          mail_date?: string;
        }>;
      };
      const messages = (data.list || []).map((m) => {
        const text = `${m.mail_subject || ''} ${m.mail_excerpt || ''}`;
        const otpMatch = text.match(/\b(\d{5,8})\b/);
        return {
          id: m.mail_id || '',
          from: m.mail_from || '',
          subject: m.mail_subject || '',
          excerpt: m.mail_excerpt || '',
          date: m.mail_date || '',
          otp: otpMatch ? otpMatch[1] : null,
        };
      });
      res.json({ messages });
    } catch (err) {
      res.status(502).json({
        error: err instanceof Error ? err.message : 'Failed to check inbox',
      });
    }
  });

  // 5. Real Outlook / Hotmail Code Reader (Microsoft OAuth2 + Graph API)
  app.post('/api/outlook/code', async (req, res) => {
    const rawLine = String(req.body?.line || '').trim();
    const parts = rawLine.split('|');
    if (parts.length < 4) {
      res.status(400).json({
        error: 'সঠিক ফরম্যাট দিন: email@hotmail.com|password|refresh_token|client_id',
      });
      return;
    }
    const [email, , refreshToken, clientId] = parts.map((p) => p.trim());
    if (!email || !refreshToken || !clientId) {
      res.status(400).json({
        error: 'email, refresh_token এবং client_id প্রতিটি অংশ প্রয়োজন।',
      });
      return;
    }

    try {
      const tokenParams = new URLSearchParams({
        client_id: clientId,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
        scope: 'https://graph.microsoft.com/Mail.Read offline_access',
      });

      const tokenRes = await fetch(
        'https://login.microsoftonline.com/common/oauth2/v2.0/token',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: tokenParams.toString(),
        }
      );

      const tokenJson = (await tokenRes.json()) as {
        access_token?: string;
        error_description?: string;
        error?: string;
      };

      if (!tokenRes.ok || !tokenJson.access_token) {
        res.status(401).json({
          error:
            tokenJson.error_description ||
            tokenJson.error ||
            'Microsoft OAuth2 refresh_token ব্যর্থ হয়েছে',
        });
        return;
      }

      const mailRes = await fetch(
        'https://graph.microsoft.com/v1.0/me/messages?$top=10&$select=subject,bodyPreview,from,receivedDateTime',
        {
          headers: {
            Authorization: `Bearer ${tokenJson.access_token}`,
            Accept: 'application/json',
          },
        }
      );

      const mailJson = (await mailRes.json()) as {
        value?: Array<{
          subject?: string;
          bodyPreview?: string;
          receivedDateTime?: string;
          from?: { emailAddress?: { address?: string } };
        }>;
        error?: { message?: string };
      };

      if (!mailRes.ok) {
        res.status(502).json({
          error: mailJson.error?.message || 'Outlook ইনবক্স পড়া যায়নি',
        });
        return;
      }

      const messages = mailJson.value || [];
      let detectedCode: string | null = null;
      let matchedSubject = '';
      for (const msg of messages) {
        const text = `${msg.subject || ''} ${msg.bodyPreview || ''}`;
        const m = text.match(/(?:FB-|\b)(\d{5,8})\b/);
        if (m) {
          detectedCode = m[1];
          matchedSubject = msg.subject || '';
          break;
        }
      }

      res.json({
        email,
        code: detectedCode,
        subject: matchedSubject,
        messagesCount: messages.length,
        latestPreview: messages[0]?.bodyPreview || '',
      });
    } catch (err) {
      res.status(502).json({
        error: err instanceof Error ? err.message : 'Outlook API সংযোগ ব্যর্থ',
      });
    }
  });

  // Mount Vite middleware in dev, or serve static dist in production
  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Auto Fb PRO server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
