"""Música de fondo generada (sin derechos de autor). Estilos: suspense, pop, lofi, rock."""
import numpy as np, wave, sys

SR = 44100

def note(m): return 440 * 2 ** ((m - 69) / 12)

def env(L, a=0.005, d=6.0):
    tt = np.arange(L) / SR
    e = np.exp(-tt * d)
    na = int(a * SR)
    if na: e[:na] *= np.linspace(0, 1, na)
    return e

def add(out, i, sig):
    L = min(len(sig), len(out) - i)
    if L > 0: out[i:i + L] += sig[:L]

def kick(L=0.25):
    tt = np.arange(int(L * SR)) / SR
    return np.sin(2 * np.pi * (50 + 90 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9)

def hat(rng, L=0.05, amp=0.12):
    n = int(L * SR)
    return amp * rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 70)

def snare(rng):
    n = int(0.18 * SR); tt = np.arange(n) / SR
    return (0.35 * rng.standard_normal(n) + 0.3 * np.sin(2 * np.pi * 190 * tt)) * np.exp(-tt * 18)

def tri(f, L):
    tt = np.arange(L) / SR
    return (2 / np.pi) * np.arcsin(np.sin(2 * np.pi * f * tt))

def sq(f, L):
    tt = np.arange(L) / SR
    return np.sign(np.sin(2 * np.pi * f * tt)) * 0.5

def make(style, dur, path, seed=1):
    rng = np.random.default_rng(seed)
    n = int(SR * dur); out = np.zeros(n)
    if style == 'suspense':
        bpm = 140; chords = [[57, 60, 64], [57, 60, 64], [53, 57, 60], [52, 56, 59]]
    elif style == 'pop':
        bpm = 118; chords = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
    elif style == 'lofi':
        bpm = 84; chords = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]]
    else:  # rock
        bpm = 128; chords = [[52, 59, 64], [48, 55, 60], [55, 62, 67], [50, 57, 62]]
    beat = 60 / bpm; bar = beat * 4
    for k in np.arange(0, dur, beat):
        i = int(k * SR); b = int(k / beat) % 4
        if style == 'lofi':
            if b in (0, 2): add(out, i, 0.7 * kick(0.3))
            if b in (1, 3): add(out, i, 0.5 * snare(rng))
        elif style == 'rock':
            add(out, i, 0.9 * kick())
            if b in (1, 3): add(out, i, 0.8 * snare(rng))
        else:
            add(out, i, 0.85 * kick())
            if style == 'pop' and b in (1, 3): add(out, i, 0.45 * snare(rng))
    step = beat / 2 if style != 'suspense' else beat / 4
    for k in np.arange(step / 2 if style != 'suspense' else 0, dur, step if style != 'suspense' else beat / 2):
        add(out, int(k * SR), hat(rng, amp=0.08 if style == 'lofi' else 0.11))
    idx = 0
    arp = beat / 2 if style in ('pop', 'rock') else (beat / 4 if style == 'suspense' else beat)
    for s in np.arange(0, dur, arp):
        ch = chords[int(s / bar) % 4]; m = ch[idx % len(ch)] + 12; idx += 1
        L = int(arp * SR * (1.6 if style == 'lofi' else 1))
        if style == 'rock':
            sig = 0.13 * sq(note(m - 12), L) * env(L, d=5)
        elif style == 'lofi':
            sig = 0.16 * (np.sin(2 * np.pi * note(m) * np.arange(L) / SR) + 0.3 * tri(note(m) * 2, L)) * env(L, a=0.02, d=3)
        else:
            sig = 0.2 * tri(note(m), L) * env(L, d=7 if style == 'suspense' else 6)
        add(out, int(s * SR), sig)
    for s in np.arange(0, dur, beat if style != 'lofi' else beat * 2):
        ch = chords[int(s / bar) % 4]; L = int((beat if style != 'lofi' else beat * 2) * SR)
        f = note(ch[0] - 24)
        sig = (0.32 * sq(f, L) * 0.6 if style == 'rock' else 0.3 * np.sin(2 * np.pi * f * np.arange(L) / SR)) * env(L, d=3)
        add(out, int(s * SR), sig)
    if style == 'lofi':  # vinyl crackle
        out += 0.01 * rng.standard_normal(n) * (rng.random(n) > 0.995)
    fade = np.ones(n); fl = int(1.0 * SR); fade[-fl:] = np.linspace(1, 0, fl); fade[:int(0.05 * SR)] = np.linspace(0, 1, int(0.05 * SR))
    out = out / np.max(np.abs(out)) * 0.8 * fade
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()

if __name__ == '__main__':
    make(sys.argv[1], float(sys.argv[2]), sys.argv[3])
