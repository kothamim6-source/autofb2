package com.fast.create.tool;

import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioTrack;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class SfxHelper {
    public enum Kind {
        CLICK,
        START,
        SUCCESS,
        ALERT
    }

    private static final int SAMPLE_RATE = 44100;
    private static final ExecutorService AUDIO_EXECUTOR = Executors.newSingleThreadExecutor();

    private SfxHelper() {}

    public static void play(Kind kind, boolean enabled) {
        if (!enabled || kind == null) return;
        AUDIO_EXECUTOR.execute(() -> {
            try {
                short[] pcm = synthesize(kind);
                if (pcm.length == 0) return;

                int minBuf = AudioTrack.getMinBufferSize(
                        SAMPLE_RATE,
                        AudioFormat.CHANNEL_OUT_MONO,
                        AudioFormat.ENCODING_PCM_16BIT);
                int byteSize = Math.max(minBuf, pcm.length * 2);

                AudioTrack track = new AudioTrack.Builder()
                        .setAudioAttributes(new AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_ASSISTANCE_SONIFICATION)
                                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                                .build())
                        .setAudioFormat(new AudioFormat.Builder()
                                .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                                .setSampleRate(SAMPLE_RATE)
                                .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                                .build())
                        .setBufferSizeInBytes(byteSize)
                        .setTransferMode(AudioTrack.MODE_STATIC)
                        .build();

                track.write(pcm, 0, pcm.length);
                track.play();
                long durationMs = (pcm.length * 1000L) / SAMPLE_RATE;
                Thread.sleep(durationMs + 40L);
                track.stop();
                track.release();
            } catch (Throwable ignored) {
            }
        });
    }

    private static short[] synthesize(Kind kind) {
        switch (kind) {
            case CLICK:
                return renderTones(new double[][]{{660.0, 0.0, 0.055, 0.14, 1}});
            case START:
                return renderTones(new double[][]{
                    {523.25, 0.0, 0.085, 0.18, 0},
                    {659.25, 0.07, 0.11, 0.18, 0}
                });
            case SUCCESS:
                return renderTones(new double[][]{
                    {587.33, 0.0, 0.085, 0.18, 0},
                    {880.0, 0.08, 0.145, 0.20, 0}
                });
            case ALERT:
                return renderTones(new double[][]{
                    {330.0, 0.0, 0.12, 0.18, 1},
                    {261.63, 0.11, 0.16, 0.18, 1}
                });
            default:
                return new short[0];
        }
    }

    // Each spec: { freqHz, offsetSec, durSec, amp, waveType (0=sine, 1=triangle) }
    private static short[] renderTones(double[][] specs) {
        double maxEnd = 0.0;
        for (double[] s : specs) {
            maxEnd = Math.max(maxEnd, s[1] + s[2]);
        }
        int totalSamples = (int) Math.ceil(maxEnd * SAMPLE_RATE);
        double[] mix = new double[totalSamples];

        for (double[] s : specs) {
            double freq = s[0];
            int startIdx = (int) (s[1] * SAMPLE_RATE);
            int len = (int) (s[2] * SAMPLE_RATE);
            double amp = s[3];
            boolean triangle = s[4] > 0.5;
            int attack = Math.max(1, (int) (0.012 * SAMPLE_RATE));

            for (int i = 0; i < len && (startIdx + i) < totalSamples; i++) {
                double t = (double) i / SAMPLE_RATE;
                double env = (i < attack)
                        ? ((double) i / attack)
                        : Math.pow(1.0 - ((double) (i - attack) / Math.max(1, len - attack)), 1.7);
                double phase = (t * freq) % 1.0;
                double wave = triangle
                        ? (4.0 * Math.abs(phase - 0.5) - 1.0)
                        : Math.sin(2.0 * Math.PI * freq * t);
                mix[startIdx + i] += wave * amp * env;
            }
        }

        short[] out = new short[totalSamples];
        for (int i = 0; i < totalSamples; i++) {
            double clamped = Math.max(-0.95, Math.min(0.95, mix[i]));
            out[i] = (short) (clamped * 32767.0);
        }
        return out;
    }
}
