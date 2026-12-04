#!/bin/sh
# بناء «أكتب بجمال»: الداخل + الأغلفة + ضبط المقاسات
set -e
cd "$(dirname "$0")/.."
node src/w1.js && node src/cover.js
for i in 1; do
  python3 ../arabic-reading-levels/src/fixbox.py output/write$i-interior.pdf 210 297
  python3 ../arabic-reading-levels/src/fixbox.py output/write$i-cover.pdf 216 303
  python3 ../arabic-reading-levels/src/fixbox.py output/write$i-back-cover.pdf 216 303
done
rm -f output/*.html
