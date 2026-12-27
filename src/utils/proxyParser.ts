export interface ParsedProxy {
  host: string;
  port: string;
  username: string;
  password: string;
  raw: string;
}

export function parseProxyString(input: string): ParsedProxy | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Format 1: user:pass@host:port
  if (trimmed.includes('@')) {
    const [authPart, hostPart] = trimmed.split('@');
    const [host, port] = (hostPart || '').split(':');
    const [username, password] = (authPart || '').split(':');
    if (host && port && /^\d+$/.test(port)) {
      return { host, port, username: username || '', password: password || '', raw: trimmed };
    }
  }

  // Format 2: host|port|user|pass or host|port
  if (trimmed.includes('|')) {
    const parts = trimmed.split('|').map((p) => p.trim());
    if (parts.length >= 2 && parts[0] && /^\d+$/.test(parts[1])) {
      return {
        host: parts[0],
        port: parts[1],
        username: parts[2] || '',
        password: parts[3] || '',
        raw: trimmed,
      };
    }
  }

  // Format 3 & 4: host:port:user:pass or host:port
  const colonParts = trimmed.split(':').map((p) => p.trim());
  if (colonParts.length >= 2 && colonParts[0] && /^\d+$/.test(colonParts[1])) {
    return {
      host: colonParts[0],
      port: colonParts[1],
      username: colonParts[2] || '',
      password: colonParts[3] || '',
      raw: trimmed,
    };
  }

  return null;
}
