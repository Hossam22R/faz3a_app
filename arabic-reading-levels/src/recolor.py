# إعادة تلوين خلفيّة الغلاف الرسميّ: يُدار لون الكحليّ إلى لون المستوى ويبقى الذهبيّ كما هو
import sys
import numpy as np
from PIL import Image
src, out, hue, sat = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
im = Image.open(src).convert('RGB')
hsv = np.array(im.convert('HSV')).astype(np.float32)
h = hsv[..., 0] * 360 / 255
# الكحليّ ودرجاته (١٣٥°–٢٨٥°) تُنقل إلى اللون الجديد مع تدرّج ناعم عند الحدود
w = np.clip(1 - np.maximum(0, np.abs(h - 210) - 75) / 25, 0, 1)
d = ((hue - 215 + 180) % 360) - 180
nh = (h + d * w) % 360
hsv[..., 0] = nh * 255 / 360
hsv[..., 1] = np.clip(hsv[..., 1] * (1 + (sat - 1) * w), 0, 255)
Image.fromarray(hsv.astype(np.uint8), 'HSV').convert('RGB').save(out, quality=93)
