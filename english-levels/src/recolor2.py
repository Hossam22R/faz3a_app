# إعادة تلوين خلفيّة غلاف المحطّات: يُدار الكحليّ إلى لون المحطّة مع ضبط التشبّع والإضاءة، ويبقى الذهبيّ كما هو
# python3 recolor2.py in.jpg out.jpg HUE SAT VAL
import sys
import numpy as np
from PIL import Image
src, out, hue, sat, val = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:6])
hsv = np.array(Image.open(src).convert('RGB').convert('HSV')).astype(np.float32)
h = hsv[..., 0] * 360 / 255
w = np.clip(1 - np.maximum(0, np.abs(h - 210) - 75) / 25, 0, 1)
d = ((hue - 215 + 180) % 360) - 180
hsv[..., 0] = ((h + d * w) % 360) * 255 / 360
hsv[..., 1] = np.clip(hsv[..., 1] * (1 + (sat - 1) * w), 0, 255)
hsv[..., 2] = np.clip(hsv[..., 2] * (1 + (val - 1) * w), 0, 255)
Image.fromarray(hsv.astype(np.uint8), 'HSV').convert('RGB').save(out, quality=93)
