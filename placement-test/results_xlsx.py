# جدولُ نتائجِ اختبارِ تحديدِ المستوى (للمعلّمات) — يحسبُ المستوى تلقائيّاً من درجاتِ الأقسام
# التشغيل: python3 placement-test/results_xlsx.py [--sample]  → output/placement-results.xlsx
import sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule, FormulaRule

N = 300
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'output', 'placement-results-sample.xlsx' if '--sample' in sys.argv else 'placement-results.xlsx')
wb = Workbook(); ws = wb.active; ws.title = 'النتائج'
ws.sheet_view.rightToLeft = True
H = ['اسم التلميذ', 'الصف (١–٦)', 'الشعبة', 'ق١ حروف /١٥', 'ق٢ كلمات /١٠', 'ق٣ جمل /٥', 'ق٤ قصة /٤', 'ق٥ إملاء /٦', 'ق٦ متقدم /١٣',
     'المستوى البيتي', 'المستوى المؤكَّد (المعلمة)', 'المستوى المعتمد', 'المتوقَّع للصف', 'الفرق', 'ملاحظات']
navy = PatternFill('solid', fgColor='1E2F4A'); calc = PatternFill('solid', fgColor='EEF3EC'); inp = PatternFill('solid', fgColor='FFF7E0')
thin = Side(style='thin', color='B8A27A'); bd = Border(left=thin, right=thin, top=thin, bottom=thin)
for c, h in enumerate(H, 1):
    x = ws.cell(1, c, h); x.font = Font(bold=True, color='FFFFFF', name='Arial'); x.fill = navy
    x.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True); x.border = bd
ws.row_dimensions[1].height = 36
for col, w in zip('ABCDEFGHIJKLMNO', [26, 9, 8, 10, 10, 9, 9, 9, 10, 11, 13, 11, 11, 20, 26]):
    ws.column_dimensions[col].width = w
ws.freeze_panes = 'B2'
for r in range(2, N + 2):
    ws[f'J{r}'] = f'=IF(OR(A{r}="",D{r}=""),"",IF(D{r}<12,1,IF(E{r}<8,2,IF(OR(F{r}<4,G{r}<2,H{r}<4),3,IF(OR(I{r}="",I{r}<9),4,5)))))'
    ws[f'L{r}'] = f'=IF(K{r}<>"",K{r},J{r})'
    ws[f'M{r}'] = f'=IF(B{r}="","",IF(B{r}=1,2,IF(B{r}=2,4,5)))'
    ws[f'N{r}'] = f'=IF(OR(L{r}="",M{r}=""),"",IF(L{r}>=M{r},"في مستوى صفّه",IF(M{r}-L{r}=1,"دونه بمستوى","دونه بمستويين فأكثر")))'
    for c in range(1, 16):
        x = ws.cell(r, c); x.border = bd; x.alignment = Alignment(horizontal='center' if c > 1 else 'right')
        x.fill = calc if c in (10, 12, 13, 14) else inp
        x.font = Font(name='Arial', bold=c in (10, 12))
def dv(rng, lo, hi, msg):
    d = DataValidation(type='whole', operator='between', formula1=str(lo), formula2=str(hi), showErrorMessage=True, errorTitle='قيمة غير صحيحة', error=msg)
    ws.add_data_validation(d); d.add(rng)
dv(f'B2:B{N+1}', 1, 6, 'الصف من ١ إلى ٦'); dv(f'D2:D{N+1}', 0, 15, 'من ٠ إلى ١٥'); dv(f'E2:E{N+1}', 0, 10, 'من ٠ إلى ١٠')
dv(f'F2:F{N+1}', 0, 5, 'من ٠ إلى ٥'); dv(f'G2:G{N+1}', 0, 4, 'من ٠ إلى ٤'); dv(f'H2:H{N+1}', 0, 6, 'من ٠ إلى ٦'); dv(f'I2:I{N+1}', 0, 13, 'من ٠ إلى ١٣'); dv(f'K2:K{N+1}', 1, 5, 'المستوى من ١ إلى ٥')
ws.conditional_formatting.add(f'N2:N{N+1}', FormulaRule(formula=[f'N2="دونه بمستويين فأكثر"'], fill=PatternFill('solid', fgColor='F5C6C6')))
ws.conditional_formatting.add(f'N2:N{N+1}', FormulaRule(formula=[f'N2="دونه بمستوى"'], fill=PatternFill('solid', fgColor='F6E3A1')))
ws.conditional_formatting.add(f'N2:N{N+1}', FormulaRule(formula=[f'N2="في مستوى صفّه"'], fill=PatternFill('solid', fgColor='DCE9D5')))

# الملخّص
s = wb.create_sheet('الملخّص'); s.sheet_view.rightToLeft = True
s['A1'] = 'توزيع التلاميذ على المستويات (حسب المستوى المعتمد)'; s['A1'].font = Font(bold=True, size=14, name='Arial'); s.merge_cells('A1:I1')
hdr = ['الصف', 'المستوى ١', 'المستوى ٢', 'المستوى ٣', 'المستوى ٤', 'المستوى ٥', 'المجموع', 'دون مستوى الصف', 'نسبة من هم دون الصف']
for c, h in enumerate(hdr, 1):
    x = s.cell(3, c, h); x.font = Font(bold=True, color='FFFFFF', name='Arial'); x.fill = navy; x.alignment = Alignment(horizontal='center', wrap_text=True); x.border = bd
names = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس']
R = f'$2:${N+1}'
for i, nm in enumerate(names):
    r = 4 + i; g = i + 1
    s.cell(r, 1, nm)
    for lv in range(1, 6):
        s.cell(r, 1 + lv, f"=COUNTIFS('النتائج'!$B$2:$B${N+1},{g},'النتائج'!$L$2:$L${N+1},{lv})")
    s.cell(r, 7, f'=SUM(B{r}:F{r})')
    s.cell(r, 8, f"=COUNTIFS('النتائج'!$B$2:$B${N+1},{g},'النتائج'!$N$2:$N${N+1},\"دونه*\")")
    s.cell(r, 9, f'=IF(G{r}=0,"",H{r}/G{r})'); s.cell(r, 9).number_format = '0%'
r = 10; s.cell(r, 1, 'المدرسة')
for c in range(2, 9):
    L = 'ABCDEFGHI'[c - 1]; s.cell(r, c, f'=SUM({L}4:{L}9)')
s.cell(r, 9, '=IF(G10=0,"",H10/G10)'); s.cell(r, 9).number_format = '0%'
for rr in range(4, 11):
    for c in range(1, 10):
        x = s.cell(rr, c); x.border = bd; x.alignment = Alignment(horizontal='center'); x.font = Font(name='Arial', bold=(rr == 10 or c == 1))
for col in 'ABCDEFGHI': s.column_dimensions[col].width = 13
s['A12'] = 'المستوى المتوقَّع تقديري: الأول ٢ (منتصف السنة)، الثاني ٤، الثالث–السادس ٥. يُعتمَد مستوى المعلمة إذا أُدخل، وإلّا المستوى البيتي.'
s['A12'].font = Font(name='Arial', italic=True, color='7A1212'); s.merge_cells('A12:I12')

# دليل
g = wb.create_sheet('طريقة الاستعمال'); g.sheet_view.rightToLeft = True
for i, t in enumerate(['١. في ورقة «النتائج» أدخلي الاسم والصف (رقم من ١ إلى ٦) ودرجات الأقسام كما في أوراق ولي الأمر.',
                       '٢. إذا توقّف التلميذ عند قسم (قاعدة التوقف) اتركي الأقسام التالية فارغة.',
                       '٣. ق٦ يُترك فارغاً لتلاميذ الصفين الأول والثاني.',
                       '٤. الأعمدة الخضراء تُحسب تلقائياً: لا تكتبي فيها.',
                       '٥. بعد تحقّقك في الصف اكتبي المستوى المؤكَّد (١–٥) فيُعتمد بدل المستوى البيتي.',
                       '٦. ورقة «الملخّص» تعرض توزيع المستويات لكل صف ونسبة من هم دون مستوى صفهم.'], 1):
    g.cell(i, 1, t).font = Font(name='Arial', size=12)
g.column_dimensions['A'].width = 110

if '--sample' in sys.argv:
    rows = [('تجربة ١', 1, 'أ', 10, None, None, None, None, None, None), ('تجربة ٢', 2, 'أ', 15, 7, None, None, None, None, None),
            ('تجربة ٣', 3, 'ب', 15, 10, 5, 4, 6, 10, None), ('تجربة ٤', 4, 'ب', 15, 10, 5, 4, 6, 7, None),
            ('تجربة ٥', 5, 'أ', 15, 10, 3, 4, 6, None, None), ('تجربة ٦', 6, 'أ', 15, 10, 5, 4, 6, 12, 4), ('تجربة ٧', 2, 'أ', 14, 9, 5, 3, 5, None, None)]
    for i, row in enumerate(rows, 2):
        for c, v in zip([1, 2, 3, 4, 5, 6, 7, 8, 9, 11], row):
            if v is not None: ws.cell(i, c, v)
wb.save(out); print(out)
