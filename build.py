import html
import json
import re
import shutil
from pathlib import Path
from sections import renderers

root = Path(__file__).parent
catalog = json.loads((root / 'projects.json').read_text())
support = json.loads((root / 'support.json').read_text())
origin = 'https://bdesbrisay.github.io/vibe-launches/'
dist = root / 'dist'
esc = html.escape
standalone = {'posture-bot', 'nocturne-atlas'}

def coffee(slug):
    if not support.get(slug):
        return ''
    match = re.fullmatch(r'https://(?:www\.)?buymeacoffee\.com/([a-z0-9_-]+)/?', support[slug], re.I)
    if not match:
        raise ValueError('Invalid Buy Me a Coffee profile for ' + slug)
    return f'<a class="coffee" href="https://buymeacoffee.com/{match[1]}">Buy me a coffee</a>'

def html_page(title, desc, slug, image, body):
    canonical = origin + (slug + '/' if slug else '')
    up = '../' * (1 + slug.count('/')) if slug else ''
    scripts = {
        'activity-explorer': '<script defer src="../activity.js"></script>',
        'asteria-lcars': '<link rel="stylesheet" href="console.css"><script defer src="console.js"></script>',
    }
    script = f'<script defer src="{up}feedback.js"></script>' + scripts.get(slug, '') if slug else ''
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title><meta name="description" content="{esc(desc)}"><link rel="canonical" href="{canonical}">
<meta property="og:type" content="website"><meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{canonical}">
<meta property="og:image" content="{origin}assets/{image}.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="{up}site.css">{script}</head><body>{body}</body></html>
'''

def theme(p):
    return f"--paper:{p['bg']};--ink:{p['ink']};--accent:{p['accent']};--deep:{p['dark']}"

def feedback_section(slug,p):
    f = p['feedback']
    repo = f"https://github.com/BDesBrisay/{p['repo']}"
    options = ''.join(f'<option>{esc(t)}</option>' for t in f['topics'])
    return f'''
<section id="feedback" class="feedback wrap">
<div class="feedback-copy"><p class="eyebrow">PRODUCT FEEDBACK</p><h2>{esc(f['label'])}</h2><p>Tell me what worked or where you got stuck. GitHub opens a prefilled public issue for you to review and submit.</p>{coffee(slug)}</div>
<form data-project="{slug}" action="{repo}/issues/new">
<label for="topic">What’s this about?</label><select id="topic" name="topic" required>{options}</select>
<label for="detail">{esc(f['question'])}</label><textarea id="detail" name="detail" required maxlength="1500" rows="4"></textarea>
<label for="context">{esc(f['context'])} <span>(optional)</span></label><input id="context" name="context" maxlength="180">
<button class="button" type="submit">Continue to GitHub</button>
<p class="help">A GitHub account is required. Keep personal information out of public issues.</p>
<noscript><p>JavaScript prepares the issue for you. You can also <a href="{repo}/issues/new">open an issue directly</a>.</p></noscript>
</form></section>'''

def project(slug,p):
    repo = f"https://github.com/BDesBrisay/{p['repo']}"
    body = f'''<div class="product {p['layout']}" style="{theme(p)}">
<header class="top wrap"><div class="project-lockup"><a href="../">Vibe Projects</a><span>{esc(p['name'])}</span></div><nav aria-label="Page navigation"><a href="#features">Explore</a><a href="#feedback">Feedback</a></nav></header>
<main>{renderers[slug](p)}{feedback_section(slug,p)}</main>
<footer class="bottom wrap"><a href="../">More Vibe Projects</a><a href="{repo}">Source on GitHub</a></footer></div>'''
    return html_page(p['name'],p['description'],slug,p['image'],body)

def feedback_page(slug,p):
    body = f'''<div class="product {p['layout']}" style="{theme(p)}">
<header class="top wrap"><a class="wordmark" href="../../">Vibe Projects</a><a href="{esc(p['url'])}">Open {esc(p['name'])}</a></header>
<main><div class="wrap feedback-heading"><h1>{esc(p['name'])} feedback</h1></div>{feedback_section(slug,p)}</main></div>'''
    return html_page(p['name'] + ' feedback',p['description'],'feedback/'+slug,p['image'],body)

def redirect(slug,p):
    app = esc(p['url'])
    feedback = '../feedback/' + slug + '/'
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>{esc(p['name'])}</title>
<link rel="canonical" href="{app}"><script defer src="../redirect.js"></script></head>
<body><main><h1>{esc(p['name'])}</h1><p><a id="app" href="{app}">Open the app</a></p>
<p><a id="feedback" href="{feedback}">Give feedback</a></p></main></body></html>'''

shutil.rmtree(dist,ignore_errors=True)
shutil.copytree(root / 'assets',dist / 'assets')
for name in ['site.css', 'feedback.js', 'activity.js', 'redirect.js']:
    shutil.copy2(root / name,dist / name)
for slug,p in catalog.items():
    out=dist / slug
    out.mkdir()
    if slug in standalone:
        (out / 'index.html').write_text(redirect(slug,p),encoding='utf8')
        feedback_out = dist / 'feedback' / slug
        feedback_out.mkdir(parents=True)
        (feedback_out / 'index.html').write_text(feedback_page(slug,p),encoding='utf8')
    else:
        (out / 'index.html').write_text(project(slug,p),encoding='utf8')

cards=''.join(f'''<a class="project-card" style="--card:{p['dark']};--card-accent:{p['accent']}" href="{esc(p["url"]) if slug in standalone else slug + "/"}">
<div class="card-art {p['layout']}" aria-hidden="true"><i></i><i></i><i></i></div><div class="card-copy"><div class="eyebrow">{p['label']}</div><h2>{esc(p['name'])}</h2><p>{esc(p['short'])}</p></div></a>''' for slug,p in catalog.items())
(dist / 'index.html').write_text(html_page('Vibe Projects · Bryce DesBrisay','Four small apps, tools and experiments you can try today.','','nocturne-atlas',f'''
<div class="directory"><header class="top wrap"><a class="wordmark" href="./">Vibe Projects</a><nav aria-label="Author links"><a href="https://bdesbrisay.github.io/projects/">Bryce DesBrisay</a></nav></header>
<main class="wrap"><section class="index-intro"><h1>Vibe <em>Projects.</em></h1><p>Four things I built for the desk, the browser, the bridge, and a quiet night.</p></section>
<div class="cards">{cards}</div></main><footer class="bottom wrap"><a href="https://bdesbrisay.github.io/projects/">Project archive</a><a href="https://github.com/BDesBrisay">GitHub</a></footer></div>
'''),encoding='utf8')
