# دمج غلاف كتاب التلميذ مع داخله وظهره في ملف واحد للعرض والإرسال (ملفات المطبعة المنفصلة تبقى كما هي)
# الغلاف 216×303 مم بهامش قصّ 3 مم، فيُقصّ إلى 210×297 ليطابق صفحات الداخل A4
# python3 src/merge-student.py → output/station{1..6}-student-full.pdf
import os
from pypdf import PdfReader, PdfWriter
OUT = os.path.join(os.path.dirname(__file__), '..', 'output')
B = 3 * 72 / 25.4
for n in range(1, 7):
    w = PdfWriter()
    def cover(name):
        p = PdfReader(os.path.join(OUT, name)).pages[0]
        x0, y0, x1, y1 = [float(v) for v in p.mediabox]
        for box in (p.mediabox, p.cropbox, p.trimbox, p.bleedbox, p.artbox):
            box.lower_left = (x0 + B, y0 + B); box.upper_right = (x1 - B, y1 - B)
        w.add_page(p)
    cover(f'station{n}-student-cover.pdf')
    for p in PdfReader(os.path.join(OUT, f'station{n}-student.pdf')).pages: w.add_page(p)
    cover(f'station{n}-student-back-cover.pdf')
    path = os.path.join(OUT, f'station{n}-student-full.pdf')
    with open(path, 'wb') as f: w.write(f)
    print(path, len(w.pages))
