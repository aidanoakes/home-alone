const fs=require('fs');const D=JSON.parse(fs.readFileSync('/tmp/exp/data.json','utf8'));
const {Document,Packer,Paragraph,TextRun,HeadingLevel,Table,TableRow,TableCell,WidthType,BorderStyle,ShadingType,AlignmentType,PageNumber,Footer,PageBreak,ExternalHyperlink}=require('docx');
const F='Times New Roman';
function runs(s,opts={}){ // handle *italic*, **bold**, Hebrew
  const out=[];const re=/(\*\*[^*]+\*\*|\*[^*]+\*|[\u0590-\u05FF][\u0590-\u05FF ]*[\u0590-\u05FF]|[\u0590-\u05FF])/g;let last=0,m;
  while((m=re.exec(s))){ if(m.index>last) out.push(new TextRun({text:s.slice(last,m.index),...opts}));
    const t=m[0]; if(t.startsWith('**')) out.push(new TextRun({text:t.slice(2,-2),bold:true,...opts}));
    else if(t.startsWith('*')) out.push(new TextRun({text:t.slice(1,-1),italics:true,...opts}));
    else out.push(new TextRun({text:t,rightToLeft:true,font:{name:F,hint:'cs'},...opts}));
    last=m.index+t.length;}
  if(last<s.length) out.push(new TextRun({text:s.slice(last),...opts})); return out;}
const P=(s,o={})=>new Paragraph({children:runs(s),spacing:{after:160,line:360},...o});
const kids=[];
const b=D.blocks;
kids.push(new Paragraph({heading:HeadingLevel.TITLE,children:[new TextRun(b[0][1])]}));
kids.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:120},children:[new TextRun({text:b[1][1],italics:true,size:28})]}));
kids.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:480},children:[new TextRun({text:'Aidan Oakes · Level 2 research project · Word count: 2,081 (excluding citations, headings, tables and bibliography)',size:20})]}));
const bd={style:BorderStyle.SINGLE,size:4,color:'999999'};const borders={top:bd,bottom:bd,left:bd,right:bd};
for(const x of b.slice(2)){
  if(x[0]==='h') kids.push(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun(x[1])]}));
  else if(x[0]==='p') kids.push(P(x[1]));
  else if(x[0]==='table'){
    const [_,cap,rows,note]=x;const n=rows[0].length;const W=9026;const cw=n===3?[3026,3000,3000]:Array(n).fill(Math.floor(W/n));
    kids.push(new Paragraph({keepNext:true,spacing:{before:120,after:80},children:runs('**'+cap+'**')}));
    kids.push(new Table({width:{size:W,type:WidthType.DXA},columnWidths:cw,rows:rows.map((r,ri)=>new TableRow({tableHeader:ri===0,children:r.map((c,ci)=>new TableCell({borders,width:{size:cw[ci],type:WidthType.DXA},margins:{top:60,bottom:60,left:100,right:100},shading:ri===0?{type:ShadingType.CLEAR,fill:'E8E4F3',color:'auto'}:undefined,children:[new Paragraph({children:runs(c,{size:22,bold:ri===0})})]}))}))}));
    kids.push(new Paragraph({spacing:{before:80,after:240},children:runs(note,{size:20,italics:true})}));
  }
}
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun('VI. Bibliography')]}));
for(const [g,lab] of [['a','Ancient sources'],['m','Modern sources']]){
  kids.push(new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun(lab)]}));
  const L=D.bib.filter(e=>e.g===g).sort((a,c)=>a.t.localeCompare(c.t));
  for(const e of L){const r=runs(e.t,{size:22});if(e.u){r.push(new TextRun({text:' Available at: ',size:22}));r.push(new ExternalHyperlink({link:e.u,children:[new TextRun({text:e.u,style:'Hyperlink',size:22})]}));r.push(new TextRun({text:'.',size:22}));}
    kids.push(new Paragraph({children:r,indent:{left:567,hanging:567},spacing:{after:120,line:300}}));}
}
kids.push(new Paragraph({children:[new PageBreak()]}));
kids.push(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun('AI declaration')]}));
for(const s of [
 'I used generative AI (Claude, made by Anthropic) in this project, as advised by my tutor.',
 'Website: Claude wrote the code for the interactive website (layout, design, figures and the script that turns my essay text and bibliography into the site), following my instructions on content and design.',
 'Essay: I wrote the argument and drafts of the essay myself. Claude suggested edits for clarity, grammar, coherence and length, and helped me find and check sources and page numbers. I reviewed every change and source, and the final wording and argument are my own responsibility.',
 'Report and bibliography: Claude generated this Word report and the Excel bibliography from the same essay text and bibliography as the website, so that all three match.',
 'I have checked the citations against the sources I had access to. Any errors that remain are my own.'
]) kids.push(P(s));
kids.push(new Paragraph({spacing:{before:480,after:240},children:[new TextRun('Signed: ______________________________')]}));
kids.push(new Paragraph({spacing:{after:240},children:[new TextRun('Name: Aidan Oakes')]}));
kids.push(new Paragraph({children:[new TextRun('Date: ______________________________')]}));
const doc=new Document({styles:{default:{document:{run:{font:F,size:24}}},paragraphStyles:[
 {id:'Title',name:'Title',basedOn:'Normal',next:'Normal',run:{font:F,size:48,bold:true},paragraph:{alignment:AlignmentType.CENTER,spacing:{before:0,after:120},keepNext:true}},
 {id:'Heading1',name:'Heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:30,bold:true},paragraph:{spacing:{before:360,after:160},keepNext:true,outlineLevel:0}},
 {id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:26,bold:true},paragraph:{spacing:{before:240,after:120},keepNext:true,outlineLevel:1}}]},
 sections:[{properties:{page:{margin:{top:1440,bottom:1440,left:1440,right:1440}}},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],size:20})]})]})},children:kids}]});
Packer.toBuffer(doc).then(buf=>fs.writeFileSync('/tmp/exp/Home Alone report.docx',buf));
