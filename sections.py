from html import escape as esc

def actions(project):
    return (
        f'<div class="actions"><a class="button" href="{esc(project["url"])}">{esc(project["cta"])}</a>'
        f'<a class="minor" href="{esc(project["secondaryUrl"])}">{esc(project["secondary"])}</a></div>'
    )

def hero_copy(project):
    return f'<h1>{esc(project["heading"])}</h1><p class="lead">{esc(project["description"])}</p>{actions(project)}'

def facts(project):
    return ''.join(f'<article><h2>{esc(title)}</h2><p>{esc(body)}</p></article>' for title, body in project['facts'])

def posture(project):
    return f'''
<section class="desk-hero wrap">
  <div class="desk-note">{hero_copy(project)}</div>
  <figure class="posture-illustration" data-posture="steady">
    <div class="posture-rings" aria-hidden="true"></div>
    <div class="posture-status" role="status"><span class="signal-dot"></span><strong>On track</strong><small>Near your baseline</small></div>
    <figcaption><span>Camera-free preview</span><button type="button" data-posture-demo>Preview a nudge</button></figcaption>
  </figure>
</section>
<section class="desk-details wrap" id="features" aria-label="How Posture Bot works">{facts(project)}</section>'''

def activity(project):
    return f'''
<section class="activity-head wrap">
  <div>{hero_copy(project)}</div>
  <figure class="activity-visual" aria-label="Sample GitHub contribution chart">
    <div class="chart-head"><div><span>Sample activity</span><strong id="week-total" aria-live="polite">Week 12</strong></div>
      <button id="chart-view" type="button" aria-pressed="false">Switch to heatmap</button></div>
    <canvas id="year-chart" height="360" width="880" aria-label="Simulated contribution activity across 26 weeks">A sample contribution chart.</canvas>
    <div class="chart-control"><label for="chart-week">Explore a week</label><input type="range" min="1" max="26" value="12" id="chart-week"></div>
  </figure>
</section>
<section class="activity-details wrap" id="features" aria-label="Extension features">{facts(project)}</section>'''

def asteria(project):
    return f'''
<section class="asteria-hero wrap">
  <div class="asteria-intro"><div class="asteria-stripe" aria-hidden="true"></div>{hero_copy(project)}</div>
  <div id="component-console" class="component-console" aria-label="Interactive Asteria component example">
    <p>Load the interactive control panel with JavaScript, or open the live kit above.</p>
  </div>
</section>
<section class="asteria-details wrap" id="features" aria-label="Ways to use Asteria">{facts(project)}</section>'''

def nocturne(project):
    return f'''
<section class="night-hero" aria-label="Preview the atlas">
  <canvas class="night-art" aria-hidden="true"></canvas>
  <div class="night-light" aria-hidden="true"></div>
  <div class="night-copy wrap">{hero_copy(project)}</div>
  <div class="night-selector wrap" aria-label="Choose a night landscape">
    <button type="button" data-night="0" aria-pressed="true"><strong>Desert Moonrise</strong><span>High desert</span></button>
    <button type="button" data-night="1" aria-pressed="false"><strong>Polar Veil</strong><span>Arctic coast</span></button>
    <button type="button" data-night="2" aria-pressed="false"><strong>Blue Hollow</strong><span>Alpine lake</span></button>
  </div>
</section>
<section class="night-guide wrap" id="features">
  <div><h2>Find a sky to stay in.</h2><p>Start a soundscape and tap the stars to add notes. Switch scenes whenever you want a different night.</p></div>
  <div><h2>Take the atlas offline.</h2><p>Download the webpage from the source repository. The drawings and sound travel with it.</p></div>
</section>'''

renderers = {'posture-bot': posture, 'activity-explorer': activity, 'asteria-lcars': asteria, 'nocturne-atlas': nocturne}
