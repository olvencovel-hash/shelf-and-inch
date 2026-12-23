import json,html,shutil,csv,pathlib,urllib.parse as U
from content import GUIDES
R=pathlib.Path(__file__).parent;C=json.loads((R/'config.json').read_text());O=R/'public'
pins=R/'pins'
shutil.rmtree(O,ignore_errors=True);shutil.copytree(R/'static',O)
if pins.exists():shutil.copytree(pins,O/'pins')
e=html.escape;N=e(C['name']);B=C['base_url'].rstrip('/');DATE='2026-12-23'
DISC='As an Amazon Associate I earn from qualifying purchases.' if C['amazon_tag'] else ''
def link(q):
    p={'k':q}
    if C['amazon_tag']:p['tag']=C['amazon_tag']
    return e(f"https://{C['amazon_domain']}/s?{U.urlencode(p)}")
def page(path,title,desc,body,img='',ld='',script='',index=True):
    d=B+'/' if path=='404.html' else '../' if '/' in path else ''  # 404 is served at any depth
    can=B+'/'+path.replace('index.html','')
    t=f'{title} | {C["name"]}' if path!='index.html' else f'{C["name"]}: {title}'
    s=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t)}</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{can}">{'' if index else '<meta name="robots" content="noindex">'}
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{can}">{f'<meta property="og:image" content="{B}/{img}">' if img else ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="{d}style.css">{ld}</head><body>
<header class="top"><div class="in"><a class="logo" href="{d}index.html">{N}</a><a href="{d}index.html#guides">Guides</a><a href="{d}about.html">About</a></div></header>
<main>{body}</main><footer class="band"><div class="in"><p>{DISC}</p><a href="{d}about.html">How we work</a><a href="{d}disclosure.html">Affiliate disclosure</a><a href="{d}privacy.html">Privacy</a></div></footer>{script and f'<script src="{d}{script}"></script>'}</body></html>'''
    p=O/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
def cards(gs,d=''):return '<div class="list">'+''.join(f'<a href="{d}guides/{g["slug"]}.html"><b>{e(g["title"])}</b>{e(g["desc"])}</a>' for g in gs)+'</div>'
inp=lambda i,l,v,x='':f'<label{x}><span id="{i}l">{l}</span><input id="{i}" value="{v}" autocomplete="off"></label>'
home=f'''<section class="band y"><div class="in hero"><div><h1>Will that organizer fit your cabinet?</h1><p>Type in your sizes before you buy. Inches, fractions welcome.</p>
<fieldset class="f"><legend>Your cabinet opening</legend>{inp('cw','Width','14 1/2')}{inp('ch','Height','12')}{inp('cd','Inside depth','21')}</fieldset>
<fieldset class="f"><legend>The organizer</legend>{inp('ow','Width','13')}{inp('oh','Height','9')}{inp('od','Depth','18',' id="odw"')}</fieldset>
<label>How it moves<select id="kind"><option value="slide">Slides out</option><option value="still">Stays still</option><option value="spin">Spins (lazy Susan)</option></select></label></div>
<div id="out" aria-live="polite"><svg viewBox="0 0 400 285" role="img" aria-label="Front view of the organizer inside the cabinet opening, to scale"><rect width="400" height="285" rx="6" fill="#e9b400"/><rect id="open" fill="#1f1a3d"/><rect id="org"/><rect id="lip"/><rect y="262" width="400" height="23" fill="#b98d00"/></svg><p id="verdict">Enter every size</p><p id="why"></p></div></div>
<div class="in"><p>Measure the narrowest gap with the door open, including hinges. For height, include whatever will stand on the organizer. Margins are our starting points, so follow the maker's instructions if they ask for more.</p></div></section>
<section class="band" id="guides"><div class="in"><h2 style="margin-top:0">Measure first, buy once</h2>{cards(GUIDES)}</div></section>'''
page('index.html','Will that organizer fit your cabinet?','Free fit checker and measuring guides for small kitchens and rentals.',home,script='fit.js')
for i,g in enumerate(GUIDES):
    disc=f'<p class="disc">{DISC} The Amazon links on this page are paid links.</p>' if C['amazon_tag'] else ''
    lab=' (paid link)' if C['amazon_tag'] else ''
    shop='<section class="shop"><h2>What to look for</h2><p>These open Amazon searches, not picks. We haven\'t tested these products, so check each size against yours.</p><ul>'+''.join(f'<li><a rel="sponsored nofollow noopener" target="_blank" href="{link(q)}">{e(l)} on Amazon</a>{lab}<br>Check: {e(c[0].lower()+c[1:])}.</li>' for l,q,c in g['shop'])+'</ul></section>'
    ld='<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@type":"Article","headline":g['title'],"description":g['desc'],"datePublished":DATE,"author":{"@type":"Organization","name":C['name']}}).replace('<','\\u003c')+'</script>'
    rel=[GUIDES[(i+1)%len(GUIDES)],GUIDES[(i+2)%len(GUIDES)]]
    page(f'guides/{g["slug"]}.html',g['title'],g['desc'],f'<div class="band"><div class="in"><article><h1>{e(g["title"])}</h1>{disc}{g["body"]}<p><a href="../index.html">Check your sizes with the fit tool</a></p>{shop}</article><h2>Read next</h2>{cards(rel,"../")}</div></div>',img=f'pins/{g["slug"]}.png',ld=ld)
wrap=lambda h,b:f'<div class="band"><div class="in"><article><h1>{h}</h1>{b}</article></div></div>'
mail=f'<p>Contact: <a href="mailto:{e(C["contact_email"])}">{e(C["contact_email"])}</a></p>' if C['contact_email'] else ''
page('about.html','How we work','How our guides are made and what we have and have not tested.',wrap('How we work',f'''<p>{N} helps people in small kitchens and rentals buy storage that fits.</p><p><b>Our guides are written with AI assistance.</b> They cover measuring and choosing, which you can check yourself with a tape measure.</p><p><b>We don't claim to have tested products we haven't.</b> If we test something, the page will say so and show our own photos.</p><p>Found a mistake? Tell us and we'll correct it.</p>{mail}'''))
page('disclosure.html','Affiliate disclosure','How this site may earn money.',wrap('Affiliate disclosure',f'<p>{DISC}</p><p>If you buy after following one of our Amazon links, we may earn a commission at no extra cost to you.</p>' if C['amazon_tag'] else '<p>This site doesn\'t currently earn money from its links. If that changes, this page and the guides will say so.</p>'))
page('privacy.html','Privacy','What this site collects.',wrap('Privacy','<p>This site sets no cookies of its own, and has no accounts or sign-up forms. The sizes you type into the fit tool stay in your browser.</p><p>Our hosting provider may keep standard server logs, such as IP addresses. Fonts load from Google, which receives your IP address when they do.</p><p>When you follow a link to Amazon, Amazon may set cookies and its own privacy policy applies.</p>'+mail))
page('404.html','Page not found','Page not found.',wrap('Page not found',f'<p>Try the <a href="{B}/">home page</a>.</p>'),index=False)
urls=['','about.html','disclosure.html','privacy.html']+[f'guides/{g["slug"]}.html' for g in GUIDES]
(O/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{B}/{u}</loc></url>' for u in urls)+'</urlset>')
(O/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {B}/sitemap.xml\n')
for batch,fn in ((1,'pinterest-pins.csv'),(2,'pinterest-pins-2.csv')):  # one file per batch, so pins aren't uploaded twice
    with open(R/fn,'w',newline='') as fh:
        w=csv.writer(fh);w.writerow(['Title','Media URL','Pinterest board','Description','Link'])
        for g in GUIDES:
            if g.get('batch',1)==batch:w.writerow([g['pin'],f'{B}/pins/{g["slug"]}.png','Small kitchen storage',g['desc'],f'{B}/guides/{g["slug"]}.html'])
print('built',len(urls),'pages')
