"""Fox Brawl's tunes, played by the band behind Tailwind's soundtrack (make.py and games.py in that repo, which should sit beside this one).
   python3 music/tunes.py             all of them        python3 music/tunes.py valley     just one
A beat has to last a whole number of game frames, because Juno hits harder on it: bpm = 3600 / frames. The frames are `beat` in stages.js.
Each file has half a second of overlap at both ends, so it repeats without a gap. The lengths go in music/lengths.json."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../../tailwind/soundtrack')
import numpy as np
import make as M, games as G
from score import O
two = lambda lead, **k: {'with': lead, **k}
ROCK = dict(drive=[(0, 0, 1), (1, 0, 1), (2, '12', 1), (3, 0, 1), (4, 0, 1), (5, 2, 1), (6, '12', 1), (7, 'to', 1)], long=[(0, 0, 3), (3, 0, 3), (6, 2, 2)])
BEAT = dict(main=dict(kick='x..xx...', snare='..x...x.', hat='xoxoxoxo'), big=dict(kick='x.x.x.xx', snare='..x...x.', hat='xoxoxoxo', tamb='.x.x.x.x', tom='.......o'))
TUNES = {
 # The theme: a call to arms with a grin
 'theme': dict(frames=28, steps=8, beat_steps=2, lead='trumpet', comp='pluck', style='drive', last='D', low='bass', bass_vol=0.36, comp_vol=0.2, pad=0.07, arp=('chip', 1, 0.035, 0),
  bassline=ROCK, stabs=dict(drive=[(0, 1), (3, 1), (6, 1)], long=[(0, 2), (3, 2), (6, 1)]), drums=BEAT, fill=(['snare', 'tom'], [4, 5, 6, 7]),
  tunes=dict(A=('D5*3 A5*3 G5*2 | F#5*2 E5*2 D5*4 | B5*3 A5*3 F#5*2 | E5*6 r*2 | D5*3 A5*3 D6*2 | C6*3 B5*3 G5*2 | A5*2 F#5*2 D5*2 E5*2 | D5*6 r*2', ['D', 'D', 'G', 'A', 'D', 'C G', 'D A', 'D']),
             B=('B5*2 B5 C#6 D6*4 | C#6*2 A5*2 E5*4 | G5*2 G5 A5 B5*4 | A5*2 F#5*2 D5*4 | B5*2 B5 C#6 D6*4 | E6*3 D6 C#6*4 | D6*2 B5*2 G5*2 B5*2 | A5*4 C#6*4', ['Bm', 'A', 'G', 'D', 'Bm', 'A', 'G', 'A'])),
  loop=['A', O('A', answer='bells', drums='big', **two('brass')), O('B', lead='flute', style='long'), O('A', lead='chip', drums='big', **two('trumpet'))]),
 # Windmill Island: a surf guitar meets a steel band. A major
 'island': dict(frames=27, steps=8, beat_steps=2, lead='steel', comp='piano', style='surf', last='A', bass_vol=0.44, comp_vol=0.15, room=1.2,
  bassline=dict(surf=[(0, 0, 1), (1, 0, 1), (3, '12', 1), (4, 0, 1), (6, 2, 1), (7, 'to', 1)], long=ROCK['long']), stabs=dict(surf=[(1, 1), (3, 1), (5, 1), (7, 1)], long=[(2, 1), (3, 1), (6, 2)]),
  drums=dict(main=dict(kick='x..xx...', snare='..x..xx.', shaker='xoxoxoxo', conga='x..x..xx'), big=dict(kick='x.x.x.x.', snare='..x..xx.', tamb='xoxoxoxo', bell='x..x..x.', conga='.xx..xx.')), fill=(['conga', 'snare'], [4, 5, 6, 7]),
  tunes=dict(A=('A5*2 C#6 E6*2 C#6 A5*2 | B5*2 D6 F#6*2 D6 B5*2 | C#6*2 E6 A6*2 E6 C#6*2 | B5*2 A5 G#5*3 r*2 | A5*2 C#6 E6*2 C#6 A5*2 | F#5*2 A5 D6*2 A5 F#5*2 | E5 G#5 B5 D6 C#6*2 B5*2 | A5*4 r*4', ['A', 'Bm', 'A', 'E7', 'A', 'D', 'E7', 'A']),
             B=('D6*3 C#6*3 B5*2 | A5*6 r*2 | B5*3 C#6*3 D6*2 | E6*6 r*2 | F#6*3 E6*3 D6*2 | C#6*3 A5*3 E5*2 | D6*2 C#6*2 B5*2 A5*2 | G#5*4 B5*4', ['D', 'A', 'E7', 'A', 'D', 'F#m', 'Bm', 'E7'])),
  loop=['A', O('A', lead='surf', answer='marimba', drums='big'), O('B', lead='trumpet', **two('clarinet')), O('A', lead='steel', drums='big', **two('surf'))]),
 # Foxglove Valley: a village fair going much too fast. G major
 'valley': dict(frames=26, steps=8, beat_steps=2, lead='whistle', comp='pluck', style='reel', last='G', bass_vol=0.44, comp_vol=0.22, pad=0.05, strum=0.01,
  bassline=dict(reel=[(0, 0, 2), (2, 2, 1), (4, 0, 2), (6, 2, 1), (7, 'to', 1)], long=ROCK['long']), stabs=dict(reel=[(1, 1), (3, 1), (5, 1), (7, 1)], long=[(0, 1), (3, 1), (6, 1)]),
  drums=dict(main=dict(kick='x...x...', tamb='.xo.xo.x', brush='..x...x.'), big=dict(kick='x.x.x.x.', snare='..x..ox.', tamb='xoxoxoxo', low='x..x..x.')), fill=(['low', 'tom'], [4, 5, 6, 7]),
  tunes=dict(A=('G5 A5 B5 D6 r B5 D6*2 | C6 B5 A5 G5 r E5 G5*2 | A5 B5 C6 E6 r C6 A5*2 | B5*2 A5*2 D5*2 r*2 | G5 A5 B5 D6 r B5 D6*2 | E6 D6 C6 B5 r G5 E5*2 | A5 B5 C6 A5 F#5 G5 A5 F#5 | G5*4 r*4', ['G', 'C', 'Am', 'D7', 'G', 'C', 'D7', 'G']),
             B=('E6*3 B5*3 G5*2 | F#5 G5 A5 B5 D6*4 | C6*3 G5*3 E5*2 | D5 E5 F#5 G5 A5*4 | E6*3 B5*3 G5*2 | D6 C#6 D6 F#6 D6*4 | C6*2 E6*2 D6*2 C6*2 | B5*2 A5*2 F#5*2 A5*2', ['Em', 'Bm', 'C', 'D', 'Em', 'Bm', 'C', 'D7'])),
  loop=['A', O('A', lead='reed', answer='whistle', drums='big'), O('B', lead='flute', style='long', pad=1.4), O('A', lead='reed', drums='big', **two('whistle', with_octave=1))]),
 # The Travelling Stage: the band has started, and nobody's ready. C major
 'theatre': dict(frames=24, steps=8, beat_steps=2, lead='clarinet', comp='piano', style='oom', last='C6', bass_vol=0.48, comp_vol=0.17, room=1.1,
  bassline=dict(oom=[(0, 0, 1), (4, 2, 1), (7, 'to', 1)], walk=[(0, 0, 2), (2, 1, 2), (4, 2, 2), (6, 'to', 2)]), stabs=dict(oom=[(2, 1), (6, 1)], walk=[(2, 1), (5, 1), (6, 1)]),
  drums=dict(main=dict(kick='x...x...', snare='..x...xo', block='x.xx..x.'), big=dict(kick='x.x.x.x.', snare='.xx..xxo', tamb='x.x.x.x.', bell='..x...x.')), fill=(['snare', 'block'], [4, 5, 6, 7]),
  tunes=dict(A=('C6*2 D6 B5 C6 r G5*2 | E5 F5 G5 A5 G5*2 r*2 | D6*2 E6 C#6 D6 r A5*2 | F5 G5 A5 B5 A5*2 r*2 | B5*2 C6 B5 A5 G5 F5 E5 | D5 E5 F5 D5 G5*2 r*2 | E5 G5 C6 E6 D6 C6 B5 A5 | G5*2 B5*2 C6*2 r*2', ['C', 'C', 'Dm', 'Dm', 'G7', 'G7', 'C G7', 'G7 C']),
             B=('A5*2 C6*2 E6*3 D6 | C6*2 B5*2 A5*4 | G#5*2 B5*2 D6*3 C6 | B5*2 G#5*2 E5*4 | A5*2 C6*2 F6*3 E6 | D6*2 C6*2 A5*4 | D6 C6 B5 A5 G5*2 A5*2 | B5*2 C6*2 D6*2 G5*2', ['Am', 'Am', 'E7', 'E7', 'F', 'F', 'G7', 'G7'])),
  loop=['A', O('A', lead='trumpet', answer='piano', drums='big', **two('clarinet')), O('B', lead='trumpet', style='walk'), O('A', lead='piano', drums='big', **two('brass'))]),
 # The Rooftops: neon and a four-on-the-floor kick. E minor
 'rooftops': dict(frames=25, steps=8, beat_steps=2, lead='chip', comp='keys', style='pump', last='Em', low='bass', bass_vol=0.4, comp_vol=0.15, pad=0.07, room=1.5, arp=('box', 1, 0.05, 0),
  bassline=dict(pump=[(1, 0, 1), (3, 0, 1), (5, 0, 1), (7, '12', 1)], long=[(0, 0, 3), (3, 0, 3), (6, '12', 2)]), stabs=dict(pump=[(0, 1), (3, 1), (6, 1)], long=[(0, 5)]),
  drums=dict(main=dict(kick='x.x.x.x.', clap='..x...x.', hat='.x.x.x.x'), big=dict(kick='x.x.x.xx', clap='..x...x.', snare='..o...ox', hat='oxoxoxox', shaker='xxxxxxxx')), fill=(['tom', 'snare'], [4, 5, 6, 7]),
  tunes=dict(A=('E5 r E5 G5 r B5*2 A5 | G5 r E5 D5 r E5*3 | C5 r C5 E5 r G5*2 F#5 | D5*2 F#5*2 A5*3 r | E5 r E5 G5 r B5*2 D6 | E6 r D6 B5 r G5*3 | A5 r A5 C6 r E6*2 D6 | B5*2 D#6*2 F#6*3 r', ['Em', 'Em', 'C', 'D', 'Em', 'G', 'Am', 'B7']),
             B=('E6*3 D6*3 B5*2 | G5*3 A5*3 B5*2 | C6*3 B5*3 G5*2 | A5*6 r*2 | E6*3 D6*3 G6*2 | F#6*3 D6*3 A5*2 | C6*2 D6*2 E6*2 G6*2 | F#6*4 D#6*4', ['Em', 'G', 'C', 'D', 'Em', 'D', 'C', 'B7'])),
  loop=['A', O('A', answer='bells', drums='big', **two('keys')), O('B', lead='keys', style='long', **two('strings')), O('B', lead='chip', octave=-1, drums='big', **two('trumpet'))]),
 # The Roost: a march for somebody who thinks a great deal of himself. D minor
 'roost': dict(frames=27, steps=8, beat_steps=2, lead='brass', comp='pizz', style='march', last='Dm', bass_vol=0.48, comp_vol=0.22, pad=0.08, room=2.0,
  bassline=dict(march=[(0, 0, 1), (2, 0, 1), (3, 0, 1), (4, 2, 1), (6, 2, 1), (7, 'to', 1)], tango=[(0, 0, 3), (3, 0, 1), (4, 2, 2), (6, 0, 2)]), stabs=dict(march=[(2, 1), (6, 1), (7, 1)], tango=[(0, 1), (3, 1), (4, 1), (6, 1)]),
  drums=dict(main=dict(boom='x...x...', snare='o.xoo.xx', tamb='..x...x.'), big=dict(kick='x..xx.x.', snare='..x.oox.', clave='x..xx.x.', hat='xoxoxoxo')), fill=(['snare', 'tom'], [4, 5, 6, 7]),
  tunes=dict(A=('D5*2 F5 A5 D6*2 C#6 D6 | Bb5*2 A5 G5 A5*4 | G5*2 Bb5 D6 G6*2 F6 E6 | C#6*2 E6 C#6 A5*4 | D5*2 F5 A5 D6*2 C#6 D6 | F6*2 E6 D6 Bb5*4 | G5 A5 Bb5 G5 E5*2 C#5*2 | D5*4 r*4', ['Dm', 'Gm Dm', 'Gm', 'A7', 'Dm', 'Bb', 'A7', 'Dm']),
             B=('F6*3 E6 D6*2 C6*2 | A5*6 r*2 | G5*2 Bb5*2 D6*2 F6*2 | E6*6 r*2 | F6*3 E6 D6*2 A5*2 | D6*3 Bb5 G5*4 | E5 F5 G5 A5 Bb5 C#6 E6 G6 | A5*2 r*2 C#6*2 E6*2', ['F', 'F', 'Gm', 'C', 'Dm', 'Gm', 'A7', 'A7'])),
  loop=['A', O('A', lead='clarinet', answer='pizz', drums='big', **two('brass', with_octave=-1)), O('B', lead='trumpet', style='tango', drums='big'), O('A', lead='trumpet', drums='big', **two('brass'))]),
}
TUNES['win'] = {**TUNES['theme'], 'form': [O('A', lead='trumpet', bars=(4, 8), drums='big', **two('brass'))]}
def check(id, T):  # held notes a semitone above a note of the chord sound wrong
    for part, (tune, chords) in T['tunes'].items():
        for b, q, m, ln in M.parse(tune, T['steps']):
            cs = chords[b].split(); r, tones = M.chord(cs[min(len(cs) - 1, q * len(cs) // T['steps'])]); d = (m - r) % 12
            if ln > 2 and d not in [x % 12 for x in tones] and any((d - x) % 12 == 1 for x in tones): print('  clash?', id, part, 'bar', b + 1, 'step', q, chords[b])
if __name__ == '__main__':
    path = HERE + '/lengths.json'; lengths = json.load(open(path)) if os.path.exists(path) else {}
    for id, T in TUNES.items():
        if len(sys.argv) > 1 and id not in sys.argv[1:]: continue
        T['bpm'] = 3600 / T['frames']; check(id, T); mix, length = M.perform(T, id != 'win'); M.save(f'{HERE}/{id}.mp3', mix, '96k'); lengths[id] = round(length, 5); print(id, 'length', round(length, 3), 'peak', round(float(np.abs(mix).max()), 2), flush=True)
    json.dump(lengths, open(path, 'w'), indent=1)
