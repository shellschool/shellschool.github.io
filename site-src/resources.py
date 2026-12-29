"""The Resources area of shellschool.net: the track checklists and a methodology for each track.
Called from site-src/make.py with one line: resources.build(globals()). CSS and JS live in resources.css and resources.js.
Only the tracks in OPEN have a checklist and a methodology today; the others are shown grey until their modules exist."""

OPEN = ('foundations', 'web')          # the same two names are in resources/mk-checklists.mjs and login/src/index.js of the private repo
NEED = {'foundations': 'guest', 'web': 'shell'}
PTAG = {'guest': ('guest', 'Guest', '&gt;'), 'shell': ('shell', 'Shell', '$'), 'root': ('root', 'Root', '#')}
SOON = 'Coming with its modules'
COL = ['#34E27A', '#4FC3F7', '#8FA8FF', '#FFC53D', '#FF9A4D', '#FF5A52', '#C792FF', '#2ED3B7']

# A methodology: lede, phases (title, why, in, out, what to do), decision points, evidence, reporting.
WEB = dict(
  title='Web application test: the method',
  lede='How a web application penetration test runs from the first call to the retest: eight phases, what each one needs and produces, where you must decide, what to keep as evidence and what goes in the report.',
  intro='Eight phases, in order. The first sets the rules, the last checks the fixes. Testing, proof and evidence repeat for every part of the application.',
  phases=[
    ('Scope and rules', 'Agree what is tested, with which accounts, when, and what is forbidden.',
     'A request from somebody who may speak for the owner of the application.', 'Signed rules of engagement, a list of hosts and environments, test accounts and contacts.',
     ['Check that the person who signs owns the application or may speak for the owner. A hosting or cloud provider can need a second yes.',
      'Write down the addresses, the environment (production, staging or test), the dates and the hours.',
      'Ask for two accounts for each role. Without them you cannot test access between users.',
      'Write down what is forbidden, for example load that could stop the service, mail to real customers or changes to real orders.',
      'Agree how a critical finding and an accident are reported on the same day, and to whom.']),
    ('Recon', 'Learn what the application runs on and what it exposes, with the lightest touch.',
     'The scope and your permission.', 'A list of hosts, technologies and versions, and of everything that is reachable.',
     ['Begin with public sources that send nothing to the target.',
      'Then look at the hosts in scope: what answers, which server, framework and parts it shows.',
      'Check every address you find against the scope before you touch it.',
      'Keep the raw output with the time. The report needs it.']),
    ('Map and model', 'Turn what you found into one list of everything to test, in the order of what matters.',
     'The recon picture and the test accounts.', 'Every function, entry point and role in one table, with the sensitive ones marked.',
     ['Use every function once for each role, with your proxy recording.',
      'List the entry points: addresses, parameters, forms, headers, cookies, uploads and messages from other systems.',
      'Draw how sign-up, login, session, reset and logout work, request by request.',
      'Note where the application talks to other systems: payment, mail, storage, single sign-on.',
      'Ask what an attacker would want here (money, personal data, the admin area) and test that first.']),
    ('Test by area', 'Go through the map area by area, so that nothing is skipped.',
     'The map and the list of sensitive functions.', 'A list of suspected weaknesses and a list of what you tested and found sound.',
     ['Work through the test areas in a fixed order. The table below lists them with our modules.',
      'Test by hand first. Let tools cover the breadth afterwards, at a speed the target can bear.',
      'Treat every scanner result as a question. It becomes a finding when you have confirmed it yourself.',
      'Write down what you tested and found sound. Coverage is part of the result.']),
    ('Prove within the rules', 'Show that a weakness is real, with the smallest step the rules allow.',
     'A suspected weakness.', 'A confirmed finding and what it would give an attacker.',
     ['Read the rules again before each proof: is this technique, on this system, at this hour, allowed?',
      'Take the least harmful proof: your own second account, one record, one harmless value.',
      'Stop when the point is proven. Do not read, copy or change data of real people.',
      'Ask the contact before a step whose effect you cannot foresee.']),
    ('Evidence and clean-up', 'Record the proof so that others can repeat it, then leave the application as you found it.',
     'A confirmed finding and everything you added or changed.', 'Proof with exact steps and time. A system without your leftovers.',
     ['Save the request, the response and a screenshot for each proof, with host, account and time.',
      'Mask passwords, tokens and personal data in what you keep, and store it encrypted.',
      'Remove your uploads, test orders, test accounts and stored test values.',
      'Give the owner a list of what you could not remove.']),
    ('Report', 'Write it so that a manager understands the risk and a developer can fix it.',
     'Your evidence, your notes and your coverage list.', 'A report with summary, scope, findings, ratings and fixes.',
     ['Open with a summary in plain words: what was tested, the main risks, what to do first.',
      'Write each finding with location, steps to repeat it, proof, impact and a fix.',
      'Rate all findings on one agreed scale and explain each rating.',
      'Say what was not tested and why. Send the report over a protected channel and talk it through.']),
    ('Retest', 'Check that each fix works and that it opened nothing new.',
     'The report and the fixes of the owner.', 'Each finding marked fixed, partly fixed or open, with the date.',
     ['Repeat the original steps for every finding that was fixed.',
      'Try one way around each fix: another route, another role, another spelling of the same input.',
      'Look at what the fix changed nearby.',
      'Update the report, then delete or hand over the data as agreed.']),
  ],
  decide=[
    ('You find an address that is not in the scope.', 'Do not touch it. Tell the contact and ask whether the scope is extended in writing.'),
    ('A filter or firewall blocks your address.', 'Ask the contact. Whether the filter is part of the test or is opened for you is their choice, and the report says which one it was.'),
    ('The application becomes slow or shows errors while you test.', 'Stop, note the time and what you sent, and call the contact.'),
    ('You see data of real people.', 'Stop at the first record, mask it in your evidence and report it at once. That is enough proof.'),
    ('You find signs that somebody else already broke in.', 'Stop testing that system and call the contact the same hour. This is an incident now and no longer your test.'),
    ('A finding is critical.', 'Do not wait for the report. Use the same-day channel you agreed in the first phase.'),
    ('Time runs out before the map is covered.', 'Finish the sensitive functions first and list the rest in the report as not tested.'),
  ],
  evidence=['The exact request and the full response, as text.', 'A screenshot that shows the address, the account and the time.',
            'The account and role you used, and the address you came from.', 'The steps in order, so that a developer can repeat them without you.',
            'For a finding that was sound in the retest: the same request with the new answer.'],
  report=['Summary for managers: one page, no jargon.', 'Scope, dates, accounts and limits of the test.', 'How you worked, with the guide you followed.',
          'Findings, the worst first: title, rating, location, steps, proof, impact, fix.', 'What was tested and found sound.', 'What was not tested and why.', 'After the retest: the status and date of every finding.'],
)

FND = dict(
  title='First assessment of one machine: the method',
  lede='The method for your first assessment of a single machine that you own or may test, such as a lab machine: eight phases from permission to retest, in the order of the Foundations track.',
  intro='Eight phases, in order. The same shape as a professional job, at the size of one machine.',
  phases=[
    ('Permission and scope', 'Know what you may touch before you touch it.',
     'A machine you own, or a written yes from its owner.', 'The target, the dates and the forbidden actions, written down.',
     ['Get the permission in writing, with a start and an end date.', 'Write down the name and address of the target, and what is next to it and out of scope.',
      'Note who to call when something breaks.', 'Decide where your notes are kept and who may read them.']),
    ('Prepare', 'A clean, known place to work from.',
     'Your own computer.', 'An updated testing machine, one folder for the job and a notes file with times.',
     ['Update your testing machine and take a snapshot of it.', 'Make one folder for the job: notes, scans, evidence, report.',
      'Write the time before every action in your notes.', 'Check that you reach the target, and only the target.']),
    ('Discover', 'What is this machine, and what does it show to the network?',
     'The target address.', 'A table of open ports, services and versions.',
     ['Look up the names and addresses that belong to the target.', 'Find the open ports, the common ones first and all of them afterwards.',
      'Read what each service says about itself.', 'Save all output with the time.']),
    ('Look closer', 'One service at a time, from the outside in.',
     'The table of services.', 'Notes for each service: what it offers without a login, names, versions.',
     ['Open every web port in a browser and read the source and the headers.', 'See what file shares and other services offer without a password.',
      'Note every username, mail address and software version you see.', 'Do not guess passwords yet. First finish looking.']),
    ('Find weak points', 'Compare what you saw with what is known to be weak.',
     'Your notes on each service.', 'A short list of ideas, ranked.',
     ['Look up each product and version for published flaws.', 'Look for anything open without a login: shares, admin pages, backups.',
      'Check whether logins and data travel encrypted.', 'Rank the ideas: what is most likely, and what would hurt most?']),
    ('Prove with the smallest step', 'Show that a weakness is real, and stop there.',
     'The idea at the top of your list.', 'One confirmed finding with proof.',
     ['Pick the proof that changes the least on the target.', 'Read exploit code before you run it.',
      'Keep the output with the time and your address.', 'Stop when the point is proven. Do not look at private data.']),
    ('Clean up and report', 'Leave the machine as you found it and tell the owner what you saw.',
     'Your proof and your notes.', 'A machine without your leftovers and a short report.',
     ['Remove every file, account and tool you put on the target.', 'Check that the services still work as before.',
      'Write a summary in plain words, then each finding: where, what, proof, risk, fix.', 'Add what worked well, not only what was broken.']),
    ('Retest', 'A fix counts when you have seen it work.',
     'The report and the fix.', 'Each finding marked fixed, partly fixed or open, with the date.',
     ['Repeat the exact steps of every finding after the fix.', 'Check that the fix opened nothing new next to it.',
      'Mark each finding with its status and the date.', 'Keep the before and after evidence together.']),
  ],
  decide=[
    ('You are not sure whether an address is yours to test.', 'It is not, until the owner says so in writing.'),
    ('A scan answers from a machine you did not expect.', 'Stop the scan and check the address you typed.'),
    ('A service stops answering after your test.', 'Note the time and tell the owner. Do not try to hide it.'),
    ('You have two ideas and little time.', 'Take the one that changes less on the target.'),
    ('The proof would need private data.', 'Choose another proof, or describe the step and stop before it.'),
  ],
  evidence=['The command or request, and its output, as text.', 'The time, your address and the address of the target.', 'A screenshot when the proof is something you see.', 'The steps in order, so that somebody else can repeat them.'],
  report=['Summary in plain words.', 'What was in scope and when you tested.', 'Each finding: where, what, proof, risk, fix.', 'What worked well.', 'After the retest: the status of each finding.'],
)
METHOD = {'web': WEB, 'foundations': FND}

# The test areas of a web application test: the category of the OWASP Web Security Testing Guide and our modules for it.
AREAS = [
  ('Information Gathering', '01'), ('Configuration and Deployment Management Testing', '20 21 23'), ('Identity Management Testing', '02'),
  ('Authentication Testing', '02 04'), ('Authorization Testing', '05'), ('Session Management Testing', '03 08'),
  ('Input Validation Testing', '06 07 09 10 11 12 13 15 16'), ('Testing for Error Handling', '24'), ('Testing for Weak Cryptography', '22'),
  ('Business Logic Testing', '14 18'), ('Client-side Testing', '17 19'), ('API Testing', ''),
]
EXTRA = '25 26 27'
# Our phases beside the sections of PTES and the parts of the OWASP guide. Only names that were checked; a dash where we name no counterpart.
MAP = [
  ('Scope and rules', 'Pre-engagement Interactions', ''), ('Recon', 'Intelligence Gathering', 'Information Gathering'), ('Map and model', 'Threat Modeling', 'Information Gathering'),
  ('Test by area', 'Vulnerability Analysis', 'The test categories in the table above'), ('Prove within the rules', 'Exploitation', ''),
  ('Evidence and clean-up', 'Post Exploitation', ''), ('Report', 'Reporting', 'Reporting'), ('Retest', '', ''),
]


def build(g):
  H, e, rd, wr, D, hv = g['H'], g['e'], g['rd'], g['wr'], g['D'], g['hv']
  head, link, hdr, foot, plain, find = g['head'], g['link'], g['hdr'], g['foot'], g['plain'], g['find']
  news, J, T, KEYS = g['news'], g['J'], g['T'], g['KEYS']
  import re

  css = rd(D + 'resources.css'); js = rd(D + 'resources.js')
  wr(H + 'assets/resources.css', css); wr(H + 'assets/resources.js', js)
  CV, JV = hv(css), hv(js)

  def page(path, title, desc, body, script=''):
    u = 'https://shellschool.net' + path
    h = re.sub(r'<title>.*?</title>', f'<title>{e(title)} | Shell School</title>', head)
    for a in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
      h = re.sub(rf'(<meta {a} content=")[^"]*', lambda m: m[1] + e(desc), h)
    for a in ('property="og:title"', 'name="twitter:title"'):
      h = re.sub(rf'(<meta {a} content=")[^"]*', lambda m: m[1] + e(title) + ' | Shell School', h)
    h = re.sub(r'(<link rel="canonical" href=")[^"]*', r'\1' + u, h)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*', r'\1' + u, h)
    out = h + link.replace('\n</head>', f'\n<link rel="stylesheet" href="/assets/resources.css?v={CV}">\n</head>')
    out += hdr + body + '\n' + plain + '})();\n</script>\n' + script + find + '\n\n</body>\n</html>\n'
    wr(H + path.strip('/') + '/index.html', out)

  def hero(h1, lede, sticker, crumb):
    return (f'<nav class="rs-crumb" aria-label="You are here"><a href="/">Home</a> / {crumb}</nav>\n'
            f'  <section class="rs-hero"><div><h1>{e(h1)}</h1><p class="rs-lede">{e(lede)}</p></div>'
            f'<img class="rs-stk" src="/assets/resources/{sticker}.svg" width="320" height="320" alt=""></section>')

  # /resources/ itself is gone: a small stub sends old links to the checklists
  wr(H + 'resources/index.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Checklists | Shell School</title><meta name="robots" content="noindex"><link rel="canonical" href="https://shellschool.net/resources/checklists/"><meta http-equiv="refresh" content="0; url=/resources/checklists/"></head><body><p><a href="/resources/checklists/">The checklists are here.</a></p></body></html>')

  def wall(kind):
    out = ''
    for k in ['foundations'] + KEYS:
      t = T(k); img = f'<img src="/assets/stickers/{k}.svg" width="320" height="320" alt="" loading="lazy">'
      if k not in OPEN:
        out += f'<li class="soon"><div>{img}<b>{e(t["name"])}</b><small>{SOON}</small></div></li>\n'
      elif kind == 'check':
        p = PTAG[NEED[k]]
        out += f'<li><button type="button" data-k="{k}" data-need="{NEED[k]}">{img}<b>{e(t["name"])}</b><span class="ptag {p[0]}"><span class="s">{p[2]}</span>{p[1]}</span></button></li>\n'
      else:
        out += f'<li><a href="/resources/methodology/{k}/">{img}<b>{e(t["name"])}</b><small class="go">Read</small></a></li>\n'
    return out

  # ---- /resources/checklists/ ----
  body = f'''
<div class="wrap">
  <main>
  {hero('Checklists', 'The working order of a real job, from permission and recon to report and retest. Tick the steps as you do them; your ticks are saved in this browser.', 'checklists', 'Checklists')}
  <section class="rs-sec">
    <h2>Pick a track</h2>
    <p class="rs-sub">Two checklists are open today: Foundations, free with an account (Guest), and Web Application Security, with a paid plan. Each other track gets its checklist when its modules are built.</p>
    <ul class="rs-wall" id="rsWall">
{wall('check')}    </ul>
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
  page('/resources/checklists/', 'Checklists', 'Working checklists for Shell School tracks, from scope and recon to report and retest. Foundations and Web Application Security are open.', body,
       script=f'<script src="/assets/resources.js?v={JV}" defer></script>\n')

  # ---- /resources/methodology/ : the wall ----
  body = f'''
<div class="wrap">
  <main>
  {hero('Methodology', 'Every track has its own method: the order of the work, what each phase needs and produces, and where you must decide. Free to read, no account needed.', 'methodology', 'Methodology')}
  <section class="rs-sec">
    <h2>Pick a track</h2>
    <p class="rs-sub">Foundations and Web Application Security are written. Each other track gets its methodology when its modules are built.</p>
    <ul class="rs-wall">
{wall('method')}    </ul>
  </section>
  <section class="rs-end">
    <div><h2>Method first, checklist second</h2><p>The methodology says why the work has this order. The checklist of the same track is the list you tick while you do it.</p><p><a class="btn btn-secondary" href="/resources/checklists/">See the checklists</a></p></div>
    {news}
  </section>
  </main>
</div>
{foot}
'''
  page('/resources/methodology/', 'Methodology', 'The method of each Shell School track, phase by phase. Foundations and Web Application Security are open.', body)

  # ---- /resources/methodology/<track>/ ----
  loop = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9 9 0 0 1 6.7 3H21"/><path d="M21 3v4h-4"/><path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-6.7-3H3"/><path d="M3 21v-4h4"/></svg>'
  WM = {f'{i:02d}': m['n'] for i, m in enumerate(J['shellschool-web']['modules'], 1)}
  mods = lambda s: ''.join(f'<span class="rs-mod"><b>{n}</b>{e(WM[n])}</span>' for n in s.split())
  for k in OPEN:
    M, t = METHOD[k], T(k); PH = M['phases']
    flow = ''.join(f'<li style="--c:{COL[i]}"><span class="n">{i + 1}</span><b>{e(p[0])}</b></li>' for i, p in enumerate(PH))
    steps = ''.join(f'<section class="rs-step" style="--c:{COL[i]}"><h3><span class="n">{i + 1}</span>{e(p[0])}</h3><p>{e(p[1])}</p><ul>' + ''.join(f'<li>{e(x)}</li>' for x in p[4]) + '</ul></section>' for i, p in enumerate(PH))
    io = '<div class="hd"><span>Phase</span><span>What goes in</span><span>What comes out</span></div>' + ''.join(f'<div><h4>{e(p[0])}</h4><span><b>In</b>{e(p[2])}</span><span><b>Out</b>{e(p[3])}</span></div>' for p in PH)
    dec = ''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a, b in M['decide'])
    li = lambda xs: ''.join(f'<li>{e(x)}</li>' for x in xs)
    extra = ''
    if k == 'web':
      rows = ''.join(f'<tr><th scope="row">{e(a)}</th><td>{mods(m) if m else "Has its own track here: API Security."}</td></tr>' for a, m in AREAS)
      mp = ''.join(f'<tr><th scope="row">{e(a)}</th><td>{e(b) or "&ndash;"}</td><td>{e(c) or "&ndash;"}</td></tr>' for a, b, c in MAP)
      extra = f'''
    <h2>The test areas</h2>
    <p>Phase 4 goes through these areas in this order. They are the test categories of the OWASP Web Security Testing Guide; beside each stand the modules of this track that teach it.</p>
    <div class="rs-mapwrap"><table class="rs-map rs-areas">
      <thead><tr><th scope="col">Test area of the guide</th><th scope="col">Our modules</th></tr></thead>
      <tbody>{rows}</tbody>
    </table></div>
    <p class="rs-note">Three modules go beyond the test categories: {mods(EXTRA)}</p>

    <h2>How it maps to the standards</h2>
    <p>Clients often ask which guide a test follows. The work is the same; the names differ.</p>
    <div class="rs-mapwrap"><table class="rs-map">
      <caption>Our phases beside the sections of the Penetration Testing Execution Standard (PTES) and the parts of the OWASP Web Security Testing Guide. A dash means we name no counterpart.</caption>
      <thead><tr><th scope="col">Shell School</th><th scope="col">PTES</th><th scope="col">OWASP guide</th></tr></thead>
      <tbody>{mp}</tbody>
    </table></div>
    <p class="rs-note">A third guide that clients name is NIST SP 800-115, the Technical Guide to Information Security Testing and Assessment. Read the guide your client names before the kick-off and use its words in the report.</p>'''
    body = f'''
<div class="wrap">
  <main>
  <nav class="rs-crumb" aria-label="You are here"><a href="/">Home</a> / <a href="/resources/methodology/">Methodology</a> / {e(t["name"])}</nav>
  <section class="rs-hero"><div><h1>{e(M["title"])}</h1><p class="rs-lede">{e(M["lede"])}</p></div><img class="rs-stk" src="/assets/stickers/{k}.svg" width="320" height="320" alt=""></section>
  <div class="rs-body">
    <h2>The phases</h2>
    <p class="rs-sub">{e(M["intro"])}</p>
    <div class="rs-flow" role="img" aria-label="The phases in order: {e(", ".join(p[0] for p in PH))}."><ol>{flow}</ol></div>
    <p class="rs-loop">{loop} A proof often shows you something new. Then you go back, look again and test again.</p>

    <h2>What to do in each phase</h2>
    <div class="rs-steps">{steps}</div>

    <h2>What goes in and what comes out</h2>
    <p class="rs-sub">A phase is done when it has produced what the next phase needs.</p>
    <div class="rs-io">{io}</div>

    <h2>Decision points</h2>
    <p class="rs-sub">The moments where you stop and choose. Decide them before they happen.</p>
    <dl class="rs-dec">{dec}</dl>

    <h2>Evidence</h2>
    <p class="rs-sub">For every finding, keep:</p>
    <ul class="rs-list">{li(M["evidence"])}</ul>

    <h2>The report</h2>
    <p class="rs-sub">In this order:</p>
    <ol class="rs-list">{li(M["report"])}</ol>{extra}
  </div>
  <section class="rs-end">
    <div><h2>Do it with the checklist</h2><p>The {e(t["name"])} checklist is this method as a list to tick. {"It is free with an account." if k == "foundations" else "It comes with a paid plan."}</p><p><a class="btn btn-secondary" href="/resources/checklists/#{k}">Open the checklist</a></p></div>
    {news}
  </section>
  </main>
</div>
{foot}
'''
    page(f'/resources/methodology/{k}/', M['title'], M['lede'], body)
