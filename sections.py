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

renderers = {'activity-explorer': activity, 'asteria-lcars': asteria}
