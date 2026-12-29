"""The Resources area of shellschool.net: the hub, the track checklists and the one methodology.
Called from site-src/make.py with one line: resources.build(globals()). CSS and JS live in resources.css and resources.js."""

# Who may open each track's checklist, shown as a plan tag. Foundations is for everybody; core needs Shell; practice and optional need Root.
NEED = lambda k, tier: 'guest' if k == 'foundations' else ('shell' if tier == 'core' else 'root')
PTAG = {'guest': ('guest', 'Guest', '&gt;'), 'shell': ('shell', 'Shell', '$'), 'root': ('root', 'Root', '#')}

# The phases of an engagement, in order: title, why, what goes in, what comes out, and a colour for the diagram.
PHASES = [
  ('Scoping', 'Agree what may be tested, by whom, how and when, before anything else.',
   'A request from somebody who has the right to ask.', 'Written permission, a scope you can point to, rules and contacts.', '#34E27A',
   ['Check that the person who signs really owns the targets or may speak for the owner. Hosted and cloud systems often need a second yes.',
    'Write down what is in scope, what is out, the dates and hours, and the techniques that are forbidden.',
    'Agree the starting point: no knowledge, some knowledge, or accounts and documentation.',
    'Fix the contacts and how a critical finding or an accident is reported on the same day.']),
  ('Recon', 'Learn the target from the outside, with the lightest touch.',
   'The scope and your permission.', 'A picture of what the target runs and exposes.', '#4FC3F7',
   ['Start with public sources that send nothing to the target: names, addresses, documents, old copies.',
    'Then look at the target itself: which hosts answer, which services and versions they show.',
    'Check every address you find against the scope before you touch it.',
    'Keep the raw output with the time. You will need it for the report.']),
  ('Mapping', 'Turn what you found into a full list of what to test.',
   'The recon picture.', 'Every entry point, role and sensitive function, written down.', '#8FA8FF',
   ['List every way in: pages, parameters, API calls, ports, radios, people, doors.',
    'Note who may do what: the roles, the accounts and the trust between systems.',
    'Mark what matters most to the owner: money, personal data, control of the system.',
    'Decide the order of testing from that list, the most valuable first.']),
  ('Testing', 'Test each part and note where it is weak.',
   'The map and the sensitive functions.', 'A list of likely weaknesses, ranked.', '#FFC53D',
   ['Go through the map part by part with the checklist of the field. Do not jump to the interesting corner and forget the rest.',
    'Test by hand first, then let tools cover the breadth, at a speed the target can bear.',
    'Treat every scanner result as a question, not as a finding. Confirm it yourself.',
    'Note what you tested and found sound. Coverage is part of the result.']),
  ('Exploitation within the rules', 'Show that a weakness is real, with the smallest step the rules allow.',
   'A ranked weakness.', 'A confirmed finding and what it gives an attacker.', '#FF9A4D',
   ['Read the rules of engagement again before each exploit: is this technique, on this system, at this hour, allowed?',
    'Take the least harmful proof: your own account, one record, one harmless command.',
    'Read exploit code before you run it, and try it on a copy first when a crash would hurt.',
    'Stop and call the contact at once if something breaks or if you find signs of a real intruder.']),
  ('Evidence and clean-up', 'Record the proof so that others can repeat it, then leave the target as you found it.',
   'A confirmed finding, and whatever you added or changed.', 'Proof with exact steps, output and time. A system back to normal.', '#FF5A52',
   ['Save the request or command, the output and a screenshot, each with host, account and time.',
    'Mask passwords and personal data in what you keep. Store the evidence encrypted.',
    'Remove your files, accounts, jobs and tools, and undo each change.',
    'Give the owner a list of everything you could not remove.']),
  ('Reporting', 'Write it so the owner understands it and can fix it.',
   'Your evidence and notes.', 'A clear report: summary, scope, findings, risk and fixes.', '#C792FF',
   ['Open with a summary a manager can read: what was tested, the main risks, what to do first.',
    'Write each finding with location, steps to repeat it, proof, impact and a fix.',
    'Rate every finding on one agreed scale and explain the rating.',
    'Say what was not tested and why. Send the report over a protected channel and talk it through.']),
  ('Retest', 'Check that each fix works, and that it opened nothing new.',
   'The report and the owner\u2019s fixes.', 'Each finding marked fixed, partly fixed or open, with the date.', '#2ED3B7',
   ['Repeat the original steps for every finding that was fixed.',
    'Try one way around each fix: another encoding, another route, another role.',
    'Look at what the fix changed nearby.',
    'Update the report with the status and date of each finding, then delete or hand over the data as agreed.']),
]

# How the eight phases line up with three public guides. Section names as the guides use them.
MAP = [
  ('Scoping', 'Pre-engagement Interactions', 'Not a test category. The guide puts testing inside the development life cycle.', 'Planning'),
  ('Recon', 'Intelligence Gathering', 'Information Gathering (WSTG-INFO)', 'Discovery'),
  ('Mapping', 'Threat Modeling', 'Information Gathering: entry points, execution paths and architecture', 'Discovery'),
  ('Testing', 'Vulnerability Analysis', 'The test categories from Configuration and Deployment Management to API Testing', 'Discovery: vulnerability analysis'),
  ('Exploitation within the rules', 'Exploitation', 'Part of each test case', 'Attack'),
  ('Evidence and clean-up', 'Post Exploitation', 'Not a named part of the guide', 'Attack, and notes kept for the report'),
  ('Reporting', 'Reporting', 'Reporting', 'Reporting'),
  ('Retest', 'Not a named section', 'Not a named part of the guide', 'Not a named phase'),
]


def build(g):
  H, e, rd, wr, D, hv = g['H'], g['e'], g['rd'], g['wr'], g['D'], g['hv']
  head, link, hdr, foot, plain, find = g['head'], g['link'], g['hdr'], g['foot'], g['plain'], g['find']
  news, glass, J, T, href, KEYS = g['news'], g['glass'], g['J'], g['T'], g['href'], g['KEYS']
  import re

  css = rd(D + 'resources.css'); js = rd(D + 'resources.js')
  wr(H + 'assets/resources.css', css); wr(H + 'assets/resources.js', js)
  CV, JV = hv(css), hv(js)

  def top(title, desc, path):
    u = 'https://shellschool.net' + path
    h = re.sub(r'<title>.*?</title>', f'<title>{e(title)} | Shell School</title>', head)
    for a in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
      h = re.sub(rf'(<meta {a} content=")[^"]*', lambda m: m[1] + e(desc), h)
    for a in ('property="og:title"', 'name="twitter:title"'):
      h = re.sub(rf'(<meta {a} content=")[^"]*', lambda m: m[1] + e(title) + ' | Shell School', h)
    h = re.sub(r'(<link rel="canonical" href=")[^"]*', r'\1' + u, h)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*', r'\1' + u, h)
    # the top bar: mark the Resources item as the current page
    hd = hdr  # the Certifications and Resources dropdowns share one pattern from the lead; no per-page marker on the summary
    return h, hd

  def page(path, title, desc, body, script=''):
    h, hd = top(title, desc, path)
    out = h + link.replace('\n</head>', f'\n<link rel="stylesheet" href="/assets/resources.css?v={CV}">\n</head>')
    out += hd + body + '\n' + plain + '})();\n</script>\n' + script + find + '\n\n</body>\n</html>\n'
    wr(H + path.strip('/') + '/index.html', out)

  # ---- /resources/ : three tiles ----
  ICON = {
    'cmd': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 17 6-5-6-5"/><path d="M12 19h8"/></svg>',
    'check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    'method': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M8.5 6H14a2 2 0 0 1 2 2v1.5M8.5 18H14a2 2 0 0 0 2-2v-1.5"/></svg>',
  }
  tiles = [
    ('c1', ICON['cmd'], 'Commands', 'Every command you meet in the labs, explained, with examples you can copy. Opens in Foundations.', '/tracks/foundations/#/commands', 'Open commands'),
    ('c2', ICON['check'], 'Checklists', 'The working order of a real job in each field, from scope to retest. Tick the steps as you go.', '/resources/checklists/', 'See checklists'),
    ('c3', ICON['method'], 'Methodology', 'One method for every kind of engagement, from scoping to retest, and how it maps to PTES, OWASP and NIST.', '/resources/methodology/', 'Read the methodology'),
  ]
  th = ''.join(
    f'<a class="rs-tile {c}" href="{u}"><span class="rs-ic">{ic}</span><h2>{e(name)}</h2><p>{e(desc)}</p><span class="rs-go">{e(go)} &rarr;</span></a>'
    for c, ic, name, desc, u, go in tiles)
  body = f'''
<div class="wrap">
  <main>
  <nav class="rs-crumb" aria-label="You are here"><a href="/">Home</a> / Resources</nav>
  <section class="rs-hero">
    <h1>Resources</h1>
    <p class="rs-lede">Three things to keep beside you while you learn: a command reference, a checklist for every field, and one methodology for the whole job.</p>
  </section>
  <section class="rs-tiles">{th}</section>
  </main>
</div>
{foot}
'''
  page('/resources/', 'Resources', 'The command reference, the field checklists and the methodology of Shell School, in one place.', body)

  # ---- /resources/checklists/ : the track wall ----
  wall = ''
  for k in ['foundations'] + KEYS:
    t = T(k); need = NEED(k, t['tier']); p = PTAG[need]
    wall += (f'<li><button type="button" data-k="{k}" data-need="{need}">'
             f'<img src="/assets/stickers/{k}.svg" width="320" height="320" alt="" loading="lazy">'
             f'<b>{e(t["name"])}</b><span class="ptag {p[0]}"><span class="s">{p[2]}</span>{p[1]}</span></button></li>\n')
  body = f'''
<div class="wrap">
  <main>
  <nav class="rs-crumb" aria-label="You are here"><a href="/">Home</a> / <a href="/resources/">Resources</a> / Checklists</nav>
  <section class="rs-hero">
    <h1>Checklists</h1>
    <p class="rs-lede">Pick a field. Each checklist is the working order of a real job in that field, from permission and recon to report and retest. Tick the steps as you do them; your ticks are saved in this browser.</p>
  </section>
  <section class="rs-sec">
    <h2>Pick a field</h2>
    <p class="rs-sub">Foundations is free: a free account (Guest) is enough. The core tracks come with the Shell plan, and the specialist and practice tracks with Root.</p>
    <ul class="rs-wall" id="rsWall">
{wall}    </ul>
    <div class="rs-panel" id="rsPanel" aria-live="polite" hidden></div>
  </section>
  <section class="rs-end">
    <div><h2>Only test what you are allowed to test</h2><p>Every step here is for systems you own or have written permission to test. The same rule runs through all of Shell School.</p></div>
    {news}
  </section>
  </main>
</div>
{foot}
'''
  page('/resources/checklists/', 'Checklists', 'A working checklist for every Shell School track, from scope and recon to report and retest.', body,
       script=f'<script src="/assets/resources.js?v={JV}" defer></script>\n')

  # ---- /resources/methodology/ : the one methodology ----
  flow = ''.join(
    f'<li style="--c:{col}"><span class="n">{i}</span><b>{e(t)}</b><small>{e(why.split(".")[0])}</small></li>'
    for i, (t, why, _, _, col, _) in enumerate(PHASES, 1))
  io = '<div class="hd"><span>Phase</span><span>What goes in</span><span>What comes out</span></div>' + ''.join(
    f'<div><h4>{e(t)}</h4><span><b>In</b>{e(gi)}</span><span><b>Out</b>{e(go)}</span></div>'
    for t, _, gi, go, _, _ in PHASES)
  steps = ''.join(
    f'<section class="rs-step" style="--c:{col}"><h3><span class="n">{i}</span>{e(t)}</h3><p>{e(why)}</p><ul>' + ''.join(f'<li>{e(x)}</li>' for x in st) + '</ul></section>'
    for i, (t, why, _, _, col, st) in enumerate(PHASES, 1))
  rows = ''.join(
    f'<tr><th scope="row">{e(ours)}</th><td>{e(ptes)}</td><td>{e(wstg)}</td><td>{e(nist)}</td></tr>'
    for ours, ptes, wstg, nist in MAP)
  loop = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9 9 0 0 1 6.7 3H21"/><path d="M21 3v4h-4"/><path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-6.7-3H3"/><path d="M3 21v-4h4"/></svg>'
  body = f'''
<div class="wrap">
  <main>
  <nav class="rs-crumb" aria-label="You are here"><a href="/">Home</a> / <a href="/resources/">Resources</a> / Methodology</nav>
  <section class="rs-hero">
    <h1>Methodology</h1>
    <p class="rs-lede">One order of work runs through every field. Learn it once and the checklists make sense: each is this method, shaped to a particular job.</p>
  </section>
  <div class="rs-body">
    <h2>The phases of an engagement</h2>
    <p class="rs-sub">Eight phases, in order, for every kind of engagement: a web application, a network, a cloud account, a phone app, a building. The first sets the rules, the last checks the fixes.</p>
    <div class="rs-flow" role="img" aria-label="The eight phases in order: {e(", ".join(p[0] for p in PHASES))}.">
      <ol>{flow}</ol>
    </div>
    <p class="rs-loop">{loop} Testing, exploitation and evidence repeat: each proof teaches you something that sends you back to look again.</p>

    <h2>What to do in each phase</h2>
    <p class="rs-sub">The same moves in every field. The checklists fill in the tools and the details.</p>
    <div class="rs-steps">{steps}</div>

    <h2>What goes in and what comes out</h2>
    <p class="rs-sub">A phase is done when it has produced the thing the next phase needs.</p>
    <div class="rs-io">{io}</div>

    <h2>How it maps to the standards</h2>
    <p>The same work is described by three widely used guides. The names differ, the order is much the same. Use whichever your client asks for; the method does not change. Where a guide has no part of its own for a phase, the table says so.</p>
    <div class="rs-mapwrap"><table class="rs-map">
      <caption>Shell School phases lined up with PTES, the OWASP Web Security Testing Guide (stable, 4.2) and NIST SP 800-115.</caption>
      <thead><tr><th scope="col">Shell School</th><th scope="col">PTES</th><th scope="col">OWASP WSTG</th><th scope="col">NIST SP 800-115</th></tr></thead>
      <tbody>{rows}</tbody>
    </table></div>
    <p class="rs-note">PTES, the Penetration Testing Execution Standard, has seven main sections: pre-engagement interactions, intelligence gathering, threat modeling, vulnerability analysis, exploitation, post exploitation and reporting. The OWASP Web Security Testing Guide groups web tests into information gathering, configuration and deployment management, identity management, authentication, authorization, session management, input validation, error handling, weak cryptography, business logic, client-side and API testing, then reporting. NIST SP 800-115 describes four phases of a penetration test: planning, discovery, attack and reporting, with a loop from attack back to discovery.</p>
  </div>
  <section class="rs-end">
    <div><h2>See it in practice</h2><p>Each track checklist is this method applied to one field. Start with the Foundations checklist, which is free with an account.</p></div>
    {news}
  </section>
  </main>
</div>
{foot}
'''
  page('/resources/methodology/', 'Methodology', 'The phases of a penetration test, what each needs and produces, and how they map to PTES, OWASP WSTG and NIST SP 800-115.', body)
