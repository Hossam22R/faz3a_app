# يولّد تسجيلاً موسيقياً (بلا غناء) للحن الأنشودة من ملف JSON
# python3 synth.py s1u1.json → s1u1-normal.mp3 و s1u1-slow.mp3
import json, sys, subprocess, numpy as np
from scipy.io import wavfile
SR = 44100
NOTE = {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def hz(n):
    s, o = NOTE[n[0]] + (1 if '#' in n else 0), int(n[-1])
    return 440 * 2 ** ((s + 12 * (o + 1) - 69) / 12)
CHORD = {'C':['C3','E3','G3'], 'G7':['G2','B2','F3'], 'F':['F2','A2','C3']}
def tone(f, dur, amp, bright=1.0):
    n = int(SR * (dur + 0.35)); t = np.arange(n) / SR
    w = sum((bright ** k) / k * np.sin(2 * np.pi * f * k * t) for k in range(1, 6))
    env = np.exp(-t * 2.2) * np.minimum(1, t / 0.006)
    rel = np.clip((dur + 0.35 - t) / 0.35, 0, 1)
    return amp * w * env * rel
def clap(amp=0.5):
    n = int(SR * 0.12); t = np.arange(n) / SR
    x = np.random.default_rng(len(str(amp))).standard_normal(n)
    x = np.convolve(x, [1, -0.9], 'same')
    return amp * x * np.exp(-t * 38)
def click(f=1600, amp=0.35):
    n = int(SR * 0.05); t = np.arange(n) / SR
    return amp * np.sin(2 * np.pi * f * t) * np.exp(-t * 90)
def render(song, bpm, passes=2):
    beat = 60 / bpm; bars = len(song['chords'])
    total = (4 + bars * passes) * 4 * beat + 2
    out = np.zeros(int(SR * total))
    def put(x, at):
        i = int(at * SR); out[i:i + len(x)] += x[:len(out) - i]
    for b in range(4): put(click(2000 if b == 0 else 1500), b * beat)
    t0 = 4 * beat
    for p in range(passes):
        start = t0 + p * bars * 4 * beat
        for bi, ch in enumerate(song['chords']):
            bt = start + bi * 4 * beat
            notes = CHORD[ch]
            put(tone(hz(notes[0]), 2 * beat, 0.22, 0.5), bt)
            put(tone(hz(notes[0]), 2 * beat, 0.18, 0.5), bt + 2 * beat)
            for k in (1, 3):
                for nn in notes[1:]: put(tone(hz(nn), beat * 0.9, 0.07, 0.4), bt + k * beat)
        t = start
        for line in song['lines']:
            for ev in line:
                syl, pitch, dur = ev[0], ev[1], ev[2]
                if pitch: put(tone(hz(pitch), dur * beat * 0.95, 0.34, 0.6), t)
                if pitch is None or (len(ev) > 4 and ev[4]): put(clap(0.45), t)
                t += dur * beat
    out /= np.max(np.abs(out)) * 1.1
    return out
song = json.load(open(sys.argv[1]))
for name, bpm in (('normal', song['bpm']), ('slow', round(song['bpm'] * 0.75))):
    wav = f"{song['id']}-{name}.wav"
    wavfile.write(wav, SR, (render(song, bpm) * 32767).astype(np.int16))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-b:a', '128k', f"{song['id']}-{name}.mp3"], check=True)
    print(name, bpm, 'bpm')
