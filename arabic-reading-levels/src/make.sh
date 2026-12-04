#!/bin/sh
# بناء السلسلة كاملة: الكتب الأربعة + الأغلفة + ضبط المقاسات
set -e
cd "$(dirname "$0")/.."
node src/r1.js && node src/r2.js && node src/r3.js && node src/r4.js && node src/cover.js
for i in 1 2 3 4; do
  python3 src/fixbox.py output/level$i-interior.pdf 210 297
  python3 src/fixbox.py output/level$i-cover.pdf 216 303
  python3 src/fixbox.py output/level$i-back-cover.pdf 216 303
done
rm -f output/*.html
# الأغلفة الرسميّة الملوّنة (كحليّ، زمرّديّ، عنّابيّ، بنفسجيّ)
node src/formal.js
for i in 1 2 3 4; do
  python3 src/fixbox.py output/level$i-cover-formal.pdf 216 303
  python3 src/fixbox.py output/level$i-back-cover-formal.pdf 216 303
done
# كرّاسات «أختبر بثقة»
node src/exams.js 1,2,3,4 && node src/examcover.js
for i in 1 2 3 4; do
  python3 src/fixbox.py output/exam$i-interior.pdf 210 297
  python3 src/fixbox.py output/exam$i-cover.pdf 216 303
  python3 src/fixbox.py output/exam$i-back-cover.pdf 216 303
done
rm -f output/*.html
