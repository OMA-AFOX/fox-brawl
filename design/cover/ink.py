import pickle, sys, re; from pixel import *
PAL = sorted(set(re.findall(r"#[0-9a-f]{6}", open('cast.py').read() + "#17101f #ffffff #8f1c3f #ff7d77 #c9695a #fffaf0 #ffb52e #d9701c")))
if __name__ == '__main__': draw(pickle.load(open('/tmp/s/fb.pkl', 'rb')), PAL, flat=('#ffffff', '#17101f', '#0a7f70', '#3fe0c0', '#2060d8', '#6fd6ff', '#ffe45c', '#c9742b')).save(sys.argv[1])
