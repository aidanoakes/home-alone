import re, html, json, sys, os

md = open(sys.argv[1], encoding='utf-8').read().splitlines()

# ---------- bibliography (from the user's research output, Harvard style) ----------
BIB = [
 # ancient
 ('danby','a','Danby, H. (trans.) (1933) *The Mishnah: Translated from the Hebrew with Introduction and Brief Explanatory Notes*. Oxford: Oxford University Press.',None),
 ('florentin','a','Florentin, M. and Tal, A. (eds. and trans.) (2025) *The Samaritan Pentateuch: An English Translation with a Parallel Annotated Hebrew Text*. Semitic Languages and Cultures 30. Cambridge: Open Book Publishers.','https://doi.org/10.11647/OBP.0415'),
 ('frame','a','Frame, G. (ed. and trans.) (2021) *The Royal Inscriptions of Sargon II, King of Assyria (721–705 BC)*. RINAP 2. University Park, PA: Eisenbrauns.','https://oracc.museum.upenn.edu/rinap/downloads/Frame_RINAP_2.pdf'),
 ('george','a','George, A.R. (ed. and trans.) (2003) *The Babylonian Gilgamesh Epic: Introduction, Critical Edition and Cuneiform Texts*. Oxford: Oxford University Press.',None),
 ('jps','a','Jewish Publication Society (1985) *Tanakh: A New Translation of the Holy Scriptures According to the Traditional Hebrew Text*. Philadelphia, PA: Jewish Publication Society.','https://www.sefaria.org/II_Kings.17'),
 ('josephus','a','Josephus (1937) *Jewish Antiquities, Volume IV: Books 9–11*. Translated by R. Marcus. Loeb Classical Library 326. Cambridge, MA: Harvard University Press.','https://www.loebclassics.com/view/LCL326/1937/volume.xml'),
 ('josephus13','a','Josephus (1943) *Jewish Antiquities, Volume V: Books 12–13*. Translated by R. Marcus. Loeb Classical Library 365. Cambridge, MA: Harvard University Press.','https://www.loebclassics.com/view/LCL365/1943/volume.xml'),
 ('parpola','a','Parpola, S. and Watanabe, K. (eds. and trans.) (1988) *Neo-Assyrian Treaties and Loyalty Oaths*. State Archives of Assyria 2. Helsinki: Helsinki University Press.','https://oracc.museum.upenn.edu/saao/saa02/'),
 ('skehan','a','Skehan, P.W., Ulrich, E. and Sanderson, J.E. (eds.) (1992) *Qumran Cave 4.IV: Palaeo-Hebrew and Greek Biblical Manuscripts*. Discoveries in the Judaean Desert 9. Oxford: Clarendon Press.',None),
 ('steinsaltz','a','Steinsaltz, A. (trans. and commentary) (2012–2019) *Koren Talmud Bavli, tractates Kiddushin and Sanhedrin*. Jerusalem: Koren Publishers.','https://www.sefaria.org/Sanhedrin.21b'),
 # modern
 ('barag','m','Barag, D. (2009) ‘Samaritan writing and writings’, in Cotton, H.M., Hoyland, R.G., Price, J.J. and Wasserstein, D.J. (eds.) *From Hellenism to Islam: Cultural and Linguistic Change in the Roman Near East*. Cambridge: Cambridge University Press, pp.303–323.','https://doi.org/10.1017/CBO9780511641992.014'),
 ('behar','m','Behar, D.M. et al. (2010) ‘The genome-wide structure of the Jewish people’, *Nature*, 466(7303), pp.238–242.','https://doi.org/10.1038/nature09103'),
 ('cohen','m','Cohen, S.J.D. (1985) ‘The origins of the matrilineal principle in rabbinic law’, *AJS Review*, 10(1), pp.19–53.','https://doi.org/10.1017/S0364009400001185'),
 ('crouch','m','Crouch, C.L. (2014) *Israel and the Assyrians: Deuteronomy, the Succession Treaty of Esarhaddon, and the Nature of Subversion*. Atlanta, GA: SBL Press.','https://www.sbl-site.org/assets/pdfs/pubs/9781628370263_OA.pdf'),
 ('dayfani','m','Dayfani, H. (2018) ‘The relationship between paleography and textual criticism: textual variants due to graphic similarity between the Masoretic Text and the Samaritan Pentateuch as a test case’, *Textus*, 27(1), pp.3–21.','https://cris.huji.ac.il/en/publications/the-relationship-between-paleography-and-textual-criticism-textua/'),
 ('dogan','m','Dogan, S. et al. (2017) ‘A glimpse at the intricate mosaic of ethnicities from Mesopotamia: paternal lineages of the Northern Iraqi Arabs, Kurds, Syriacs, Turkmens and Yazidis’, *PLoS ONE*, 12(11), article e0187408.','https://doi.org/10.1371/journal.pone.0187408'),
 ('dusek','m','Dušek, J. (2020) ‘The importance of the Wadi Daliyeh manuscripts for the history of Samaria and the Samaritans’, *Religions*, 11(2), article 63, 1–12.','https://doi.org/10.3390/rel11020063'),
 ('goren','m','Goren, Y., Mommsen, H., Finkelstein, I. and Na’aman, N. (2009) ‘A provenance study of the Gilgamesh fragment from Megiddo’, *Archaeometry*, 51(5), pp.763–773.','https://cris.haifa.ac.il/en/publications/a-provenance-study-of-the-gilgamesh-fragment-from-megiddo/'),
 ('gudme','m','Gudme, A.K. de H. (2020) ‘Was the temple on Mount Gerizim modelled after the Jerusalem temple?’, *Religions*, 11(2), 73, pp.1–12..','https://doi.org/10.3390/rel11020073'),
 ('hjelm04','m','Hjelm, I. (2004) ‘What do Samaritans and Jews have in common? Recent trends in Samaritan studies’, *Currents in Biblical Research*, 3(1), pp.9–59.','https://in.sagepub.com/upm-data/4799_CBI_sample_copy.pdf'),
 ('hjelm15','m','Hjelm, I. (2015) ‘“The Pentateuch that the Samaritans chose”: moderne fejlslutninger vedrørende den samaritanske Pentateuks oprindelse og karakteristika’, *Dansk Teologisk Tidsskrift*, 78, pp.225–242.','https://tidsskrift.dk/dtt/article/download/105758/154532/217122'),
 ('hjelm20','m','Hjelm, I. (2020) ‘The Samaritan and Jewish versions of the Pentateuch: a survey’, *Religions*, 11(2), article 85.','https://doi.org/10.3390/rel11020085'),
 ('kartveit','m','Kartveit, M. (2019) ‘Theories of the origin of the Samaritans—then and now’, *Religions*, 10(12), article 661, 1–14.','https://doi.org/10.3390/rel10120661'),
 ('knoppers','m','Knoppers, G.N. (2013) *Jews and Samaritans: The Origins and History of Their Early Relations*. Oxford: Oxford University Press.','https://academic.oup.com/book/10746'),
 ('lashgary','m','Lashgary, Z. et al. (2011) ‘Y chromosome diversity among the Iranian religious groups: a reservoir of genetic variation’, *Annals of Human Biology*, 38(3), pp.364–371.','https://doi.org/10.3109/03014460.2010.535562'),
 ('levinson','m','Levinson, B.M. (2010) ‘Esarhaddon’s Succession Treaty as the source for the canon formula in Deuteronomy 13:1’, *Journal of the American Oriental Society*, 130(3), pp.337–347.','https://experts.umn.edu/en/publications/esarhaddons-succession-treaty-as-the-source-for-the-canon-formula/'),
 ('oefner','m','Oefner, P.J. et al. (2013) ‘Genetics and the history of the Samaritans: Y-chromosomal microsatellites and genetic affinity between Samaritans and Cohanim’, *Human Biology*, 85(6), pp.825–858.','https://web.stanford.edu/group/rosenberglab/papers/OefnerEtAl2013-HumBiol.pdf'),
 ('romer','m','Römer, T. (2017) ‘How Jeroboam II became Jeroboam I’, *Hebrew Bible and Ancient Israel*, 6(3), pp.372–382.','https://doi.org/10.1628/219222717X15162808430810'),
 ('sahakyan','m','Sahakyan, H. et al. (2017) ‘Origin and spread of human mitochondrial DNA haplogroup U7’, *Scientific Reports*, 7, article 46044, 1–9.','https://doi.org/10.1038/srep46044'),
 ('schmid','m','Schmid, K. (2021) ‘Textual, historical, sociological, and ideological cornerstones of the formation of the Pentateuch’, in Jeon, J. (ed.) *The Social Groups behind the Pentateuch*. Atlanta, GA: SBL Press, pp.29–51.','https://www.divlaw.uzh.ch/dam/jcr:ca5476a8-0a46-4d9b-a18d-60105c8086e0/Schmid2021_TextualHistoricalSociologicalIdeological_Cornerstones_Pentateuch.pdf'),
 ('shen','m','Shen, P. et al. (2004) ‘Reconstruction of patrilineages and matrilineages of Samaritans and other Israeli populations from Y-chromosome and mitochondrial DNA sequence variation’, *Human Mutation*, 24(3), pp.248–260.','https://doi.org/10.1002/humu.20077'),
 ('smith','m','Smith-Christopher, D.L. (2023) ‘Exile: history, interpretation, and theology’, in Wolfe, B.N. et al. (eds.) *St Andrews Encyclopaedia of Theology*. St Andrews: University of St Andrews.','https://www.saet.ac.uk/Christianity/ExileHistoryInterpretationandTheology'),
 ('snyman','m','Snyman, S.D. (2021) ‘Exploring Exodus themes in the book of Amos’, *Stellenbosch Theological Journal*, 7(1), pp.1–22.','https://doi.org/10.17570/stj.2021.v7n1.a08'),
 ('sparks','m','Sparks, K.L. (2007) ‘“Enūma Elish” and priestly mimesis: elite emulation in nascent Judaism’, *Journal of Biblical Literature*, 126(4), pp.625–648.','https://doi.org/10.2307/27638459'),
 ('waaler','m','Waaler, E. (2002) ‘A revised date for Pentateuchal texts? Evidence from Ketef Hinnom’, *Tyndale Bulletin*, 53(1), pp.29–54..','https://doi.org/10.53751/001c.30240'),
]
TOK = [('Waaler','waaler'),('Smith-Christopher','smith'),('Sparks','sparks'),('Knoppers','knoppers'),('Kartveit','kartveit'),
 ('Dušek','dusek'),('Cohen','cohen'),('m. Qidd','danby'),('Shen','shen'),('Dogan','dogan'),('Oefner','oefner'),
 ('Sahakyan','sahakyan'),('Behar','behar'),('Lashgary','lashgary'),('Hjelm, 2020','hjelm20'),('Hjelm, 2015','hjelm15'),
 ('Hjelm, 2004','hjelm04'),('Florentin','florentin'),('4Q22','skehan'),('Goren','goren'),('Levinson','levinson'),('Gudme','gudme'),
 ('Crouch','crouch'),('Snyman','snyman'),('Römer','romer'),('Schmid','schmid'),('Barag','barag'),('Dayfani','dayfani'),
 ('Ant. 13','josephus13'),('Ant.','josephus'),('b. Sanh','steinsaltz'),('Sargon II','frame'),('SAA','parpola'),('Gilg.','george')]
BIBLE = re.compile(r'^(\d )?(Kgs|Sam|Chr|Gen|Exod|Isa|Ezek|Hos|Amos|Deut|Ezra)\b')

def key_of(part, before):
    for t,k in TOK:
        if t in part: return k
    if BIBLE.match(part.strip()): return 'jps'
    if re.match(r'^\d{4},', part.strip()):  # year only: author named just before
        best=None; pos=-1
        for t,k in TOK:
            i=before.rfind(t.split(',')[0])
            if i>pos: pos=i; best=k
        return best
    return None

cited = {}  # key -> set(section)
cur_sec = 0
def roman(n):
    out=''
    for v,r in ((10,'X'),(9,'IX'),(5,'V'),(4,'IV'),(1,'I')):
        while n>=v: out+=r; n-=v
    return out
def cite(text):
    out=[]; last=0
    for m in re.finditer(r'\(([^()]*\d[^()]*)\)', text):
        parts=[p for p in m.group(1).split(';')]
        keys=[]; prev=None
        for p in parts:
            k=key_of(p, text[:m.start()]) or prev
            keys.append(k); prev=k
        if not any(keys): continue
        out.append(text[last:m.start()])
        segs=[]
        for p,k in zip(parts,keys):
            cited.setdefault(k,set()).add(cur_sec)
            segs.append(f'<a class="c" href="#b-{k}" data-k="{k}">{p.strip()}</a>')
        out.append('('+'; '.join(segs)+')')
        last=m.end()
    out.append(text[last:])
    return ''.join(out)

def inline(s):
    s=html.escape(s, quote=False)
    s=re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s=re.sub(r'([\u0590-\u05FF]+)', r'<span lang="he" dir="rtl">\1</span>', s)
    return cite(s)

FIG = {
 'Table 1': '<!--FIG_FST-->',
 'Table 2': '<!--FIG_TORAH-->',
}
AFTER = [('T2 and U7','<!--FIG_DOTS-->'),('41 per cent','<!--FIG_R-->'),('Old Hebrew (Florentin','<!--FIG_SCRIPT-->')]

title=sub=None; secs=[]; body=[]; i=0
while i < len(md):
    L=md[i].rstrip()
    if L.startswith('# '): title=L[2:]; i+=1; continue
    if title and sub is None and L and not L.startswith('#'): sub=L; i+=1; continue
    if L.startswith('## '):
        n,_,t=L[3:].partition('. '); cur_sec=int(n); secs.append((cur_sec,t))
        if cur_sec>1: body.append('</section>')
        body.append(f'<section id="s{cur_sec}"><h2><span class="n">{roman(cur_sec)}</span>{html.escape(t)}</h2>')
        i+=1; continue
    if L.startswith('**Table'):
        tag=FIG['Table 1' if 'Table 1' in L else 'Table 2']
        i+=1
        while i<len(md) and (not md[i].strip() or md[i].startswith('|')): i+=1
        i+=1  # caption line
        body.append(tag); continue
    if L:
        body.append(f'<p>{inline(L)}</p>')
        for t,tag in AFTER:
            if t in L: body.append(tag)
    i+=1
body.append('</section>')

def ital(s): return re.sub(r'\*(.+?)\*', r'<i>\1</i>', html.escape(s, quote=False))
bibjs={}
lists={'a':[],'m':[]}
for k,g,t,u in BIB:
    if k not in cited: continue
    ss=sorted(cited[k])
    ref=ital(t)+(f' Available at: <a href="{u}" target="_blank" rel="noopener">{html.escape(u)}</a>.' if u else '')
    bibjs[k]={'r':ref,'s':ss}
    back=' '.join(f'<a href="#s{s}">§{roman(s)}</a>' for s in ss)
    lists[g].append(f'<li id="b-{k}"><p>{ref}</p><p class="back">Cited in {back}</p></li>')
missing=[k for k in cited if k not in bibjs]
print('missing', missing, file=sys.stderr)
print('cited', len(bibjs), file=sys.stderr)

tpl=open(sys.argv[2],encoding='utf-8').read()
nav=''.join(f'<fluent-tab id="t-s{n}" data-h="s{n}" title="{html.escape(t)}"><span class="rn">{roman(n)}</span><span class="tt">{html.escape(t)}</span></fluent-tab>' for n,t in secs)
tpl=(tpl.replace('{{TITLE}}',html.escape(title)).replace('{{SUB}}',html.escape(sub)).replace('{{NAV}}',nav).replace('{{BIBN}}',roman(len(secs)+1)).replace('{{FLUENT}}',open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fluent','fluent.js'),encoding='utf-8').read().replace('</script','<\\/script')).replace('{{ESSAY}}','\n'.join(body))
     .replace('{{BIB_A}}','\n'.join(lists['a'])).replace('{{BIB_M}}','\n'.join(lists['m']))
     .replace('{{BIBJS}}',json.dumps(bibjs,ensure_ascii=False)))
for tag in ['FST','TORAH','DOTS','R','SCRIPT']:
    tpl=tpl.replace(f'<!--FIG_{tag}-->', open(os.path.join(os.path.dirname(os.path.abspath(__file__)),f'fig_{tag}.html'),encoding='utf-8').read())
open(sys.argv[3],'w',encoding='utf-8').write(tpl)
