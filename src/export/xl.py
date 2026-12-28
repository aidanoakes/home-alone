import json,re
from openpyxl import Workbook
from openpyxl.styles import Font,Alignment,PatternFill,Border,Side
from openpyxl.cell.rich_text import CellRichText,TextBlock
from openpyxl.cell.text import InlineFont
D=json.load(open('data.json'))
wb=Workbook();ws=wb.active;ws.title='Bibliography'
ws.append(['No.','Type','Full reference (Harvard)','Link','Page-specific citations in text','Sections cited'])
F='Arial';th=Side(style='thin',color='BBBBBB')
for c in ws[1]: c.font=Font(name=F,bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='5B3FA0');c.alignment=Alignment(vertical='center',wrap_text=True)
ordr={r:i for i,r in enumerate(['I','II','III','IV','V','VI','VII','VIII','IX','X','XI'])}
rows=sorted(D['bib'],key=lambda e:(e['g']!='a',e['t'].lower()))
plain=InlineFont(rFont=F,sz=10);it=InlineFont(rFont=F,sz=10,i=True)
for n,e in enumerate(rows,1):
    parts=re.split(r'(\*[^*]+\*)',e['t']);rt=CellRichText([TextBlock(it if p.startswith('*') else plain,p.strip('*')) for p in parts if p])
    cs=D['cites'].get(e['k'],[]);seen=[]
    for s,c in cs:
        if c not in seen: seen.append(c)
    ws.append([n,'Ancient' if e['g']=='a' else 'Modern',rt,e['u'] or 'Print only','; '.join(seen),', '.join(sorted({s for s,_ in cs},key=ordr.get))])
    if e['u']: ws.cell(ws.max_row,4).hyperlink=e['u']
for row in ws.iter_rows(min_row=2):
    for c in row:
        c.font=Font(name=F,size=10,color='0563C1',underline='single') if (c.column==4 and c.hyperlink) else Font(name=F,size=10)
        c.alignment=Alignment(vertical='top',wrap_text=True);c.border=Border(top=th,bottom=th,left=th,right=th)
for col,w in zip('ABCDEF',[6,10,70,34,40,14]): ws.column_dimensions[col].width=w
ws.freeze_panes='A2';ws.auto_filter.ref=f'A1:F{ws.max_row}';last=ws.max_row
s=wb.create_sheet('Summary')
for r in [['Requirement','Count','Minimum','Met?'],
 ['Ancient works',f'=COUNTIF(Bibliography!B2:B{last},"Ancient")',8,'=IF(B2>=C2,"Yes","No")'],
 ['Modern works',f'=COUNTIF(Bibliography!B2:B{last},"Modern")',22,'=IF(B3>=C3,"Yes","No")'],
 ['Total works','=B2+B3',30,'=IF(B4>=C4,"Yes","No")'],
 ['Works with a citation in the text',f'=COUNTIF(Bibliography!E2:E{last},"?*")','=B4','=IF(B5>=C5,"Yes","No")']]: s.append(r)
for c in s[1]: c.font=Font(name=F,bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='5B3FA0')
for row in s.iter_rows(min_row=2):
    for c in row: c.font=Font(name=F,size=10)
s['A7']='Minimums are from the project brief. Check that each citation names a page.';s['A7'].font=Font(name=F,size=9,italic=True)
s.column_dimensions['A'].width=36
for c in 'BCD': s.column_dimensions[c].width=12
wb.save('Home Alone bibliography.xlsx')
