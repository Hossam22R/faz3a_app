# سجلّ نتائج «كاشف المستوى» ٢ — يحسب مستوى العربي والرياضيات والقراءة والفجوة عن الصفّ
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter as L
wb = Workbook(); ws = wb.active; ws.title = 'النتائج'; ws.sheet_view.rightToLeft = True
F = lambda **k: Font(name='Cairo', **k)
thin = Side(style='thin', color='94A3B8'); B = Border(left=thin, right=thin, top=thin, bottom=thin)
heads = ['اسم التلميذ', 'الصفّ (٢–٦)'] + [f'س{i}' for i in range(1, 21)] + \
        ['جمل البصمة (٠–٣)', 'سؤال الفهم (١/٠)', 'مستوى العربي', 'مستوى الرياضيّات', 'مستوى القراءة', 'المتوقَّع', 'فجوة العربي', 'فجوة الرياضيّات', 'الحكم']
ws.append(['كاشفُ المستوى ٢ — سجلّ النتائج · ابتدائية براعم كربلاء الأهلية'])
ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=len(heads))
ws['A1'].font = F(bold=True, size=14, color='FFFFFF'); ws['A1'].fill = PatternFill('solid', fgColor='1E3A8A')
ws['A1'].alignment = Alignment(horizontal='center')
ws.append(['اكتب ١ للإجابة الصحيحة كاملةً و٠ للخطأ أو الفراغ. المستوى = أعلى مستوى متتالٍ أُجيب فيه عن السؤالين معاً. لا تعدّل الأعمدة الملوّنة.'])
ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=len(heads))
ws['A2'].font = F(size=10, color='475569')
ws.append(heads)
fills = {'a': 'DCFCE7', 'm': 'FFEDD5'}
for c, h in enumerate(heads, 1):
    cell = ws.cell(3, c); cell.font = F(bold=True, size=10); cell.border = B
    cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
    if 3 <= c <= 22:
        i = c - 2; cell.fill = PatternFill('solid', fgColor=fills['a' if (i - 1) % 4 < 2 else 'm'])
    elif c >= 25: cell.fill = PatternFill('solid', fgColor='DBEAFE')
    else: cell.fill = PatternFill('solid', fgColor='F1F5F9')
ws.row_dimensions[3].height = 34
col = lambda i: L(2 + i)  # عمود السؤال i
def level(r, off):  # off=0 عربي (س١،س٢ من كلّ مستوى)، off=2 رياضيات
    pairs = [f'AND({col(4*n+off+1)}{r}=1,{col(4*n+off+2)}{r}=1)' for n in range(5)]
    f = '5'
    for n in range(4, -1, -1): f = f'IF(NOT({pairs[n]}),{n},{f})'
    return f'=IF(COUNT({col(1)}{r}:{col(20)}{r})=0,"",{f})'
N = 45
for r in range(4, 4 + N):
    ws.cell(r, 25, level(r, 0)); ws.cell(r, 26, level(r, 2))
    ws.cell(r, 27, f'=IF(W{r}="","",IF(AND(W{r}=3,X{r}=1),"٣ + فهم",W{r}&""))')
    ws.cell(r, 28, f'=IF(B{r}="","",MAX(B{r}-2,0))')
    ws.cell(r, 29, f'=IF(OR(Y{r}="",AB{r}=""),"",Y{r}-AB{r})')
    ws.cell(r, 30, f'=IF(OR(Z{r}="",AB{r}=""),"",Z{r}-AB{r})')
    ws.cell(r, 31, f'=IF(OR(AC{r}="",AD{r}=""),"",IF(MIN(AC{r},AD{r})<0,"يحتاج دعماً",IF(MIN(AC{r},AD{r})>=1,"متقدّم","ضمن المتوقَّع")))')
    for c in range(1, len(heads) + 1):
        cell = ws.cell(r, c); cell.border = B; cell.font = F(size=11)
        cell.alignment = Alignment(horizontal='right' if c == 1 else 'center')
        if c >= 25: cell.fill = PatternFill('solid', fgColor='EFF6FF')
dv01 = DataValidation(type='whole', operator='between', formula1='0', formula2='1', allow_blank=True)
dvg = DataValidation(type='whole', operator='between', formula1='2', formula2='6', allow_blank=True)
dv3 = DataValidation(type='whole', operator='between', formula1='0', formula2='3', allow_blank=True)
for d in (dv01, dvg, dv3): ws.add_data_validation(d)
dv01.add(f'C4:V{3+N}'); dv01.add(f'X4:X{3+N}'); dvg.add(f'B4:B{3+N}'); dv3.add(f'W4:W{3+N}')
rng = f'AE4:AE{3+N}'
for t, c in [('يحتاج دعماً', 'FECACA'), ('متقدّم', 'BBF7D0'), ('ضمن المتوقَّع', 'FEF08A')]:
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'AE4="{t}"'], fill=PatternFill('solid', fgColor=c)))
for g in ('AC', 'AD'):
    ws.conditional_formatting.add(f'{g}4:{g}{3+N}', CellIsRule(operator='lessThan', formula=['0'], font=Font(color='B91C1C', bold=True)))
ws.column_dimensions['A'].width = 24; ws.column_dimensions['B'].width = 9
for c in range(3, 23): ws.column_dimensions[L(c)].width = 5
for c in range(23, 31): ws.column_dimensions[L(c)].width = 11
ws.column_dimensions['AE'].width = 14
ws.freeze_panes = 'C4'
# أمثلة توضيحية للتجربة (احذفها قبل الاستعمال)
ex = [('مثال: تلميذ صفّ رابع', 4, [1]*12 + [1, 0, 1, 1] + [0]*4, 2, 0),
      ('مثال: تلميذ صفّ سادس', 6, [1]*8 + [1, 1, 0, 0] + [0]*8, 1, 0)]
for i, (n, g, it, v, q) in enumerate(ex):
    r = 4 + i; ws.cell(r, 1, n); ws.cell(r, 2, g)
    for j, x in enumerate(it): ws.cell(r, 3 + j, x)
    ws.cell(r, 23, v); ws.cell(r, 24, q)
# ورقة المفتاح
k = wb.create_sheet('المفتاح'); k.sheet_view.rightToLeft = True
k.append(['السؤال', 'المستوى', 'المادّة', 'الإجابة'])
key = ['قلم', 'كِتاب', '٦٨', '٤٠', 'شجرة', 'ذهبَ عليٌّ إلى المدرسةِ', '٣٤', '٤٢', 'كُتُب · الجبان', 'مستشفى', '٢١', '٢٧٥٠ ديناراً',
       'الحديقة · لكنّه', 'استيقظَ', '٢٠', '٧', 'الطالبُ', 'الطالبانِ مجتهدانِ', '١٨', '١٦٢']
for i, a in enumerate(key, 1):
    k.append([i, (i - 1) // 4 + 1, 'عربي' if (i - 1) % 4 < 2 else 'رياضيّات', a])
for row in k.iter_rows():
    for c in row: c.font = F(bold=c.row == 1); c.alignment = Alignment(horizontal='center')
k.column_dimensions['D'].width = 28
wb.save('out/level-check2-results.xlsx'); print('ok')
