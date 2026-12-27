const $ = s => document.querySelector(s),
    D = DATA;
const cap = s => s[0].toUpperCase() + s.slice(1);
const WAVE = '<svg viewBox="0 0 2880 160" preserveAspectRatio="none"><path d="M0 80q360-70 720 0t720 0 720 0 720 0V160H0Z"/></svg>';
const waves = () => ['w1', 'w2', 'w3'].map(c => `<div class="waves ${c}">${WAVE}</div>`).join('');

document.title = D.name + " | Portfolio";
$('#logo').textContent = D.logo;
$('#name').textContent = D.name;
$('#tagline').textContent = D.tagline;
$('#resume').href = D.resume;
$('#heroWaves').innerHTML = waves();
$('#footWaves').innerHTML = waves();
$('#socials').innerHTML = D.socials.map(s => `<a href="${s.u}" target="_blank" rel="noopener" title="${s.n}" aria-label="${s.n}">${s.l}</a>`).join('');

const ids = ['home', 'about', 'education', 'experience', 'skills', 'projects', 'hobbies'];
$('#nav').innerHTML = ids.map(id => `<a href="#${id}">${cap(id)}</a>`).join('');

$('#aboutBody').innerHTML = `<div class="about-grid"><div>${D.about.text.map(t => `<p>${t}</p>`).join('')}</div>
  <div class="card facts">${D.about.facts.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div></div>`;

const timeline = items => `<div class="tl">${items.map(x => `<article class="card tli"><span class="yr">${x.y}</span><h3>${x.t}</h3><h4>${x.s}</h4><p>${x.d}</p></article>`).join('')}</div>`;
$('#eduBody').innerHTML = timeline(D.education);
$('#expBody').innerHTML = timeline(D.experience);

$('#skillBody').innerHTML = `<div class="skills">${D.skills.map(s => `<div class="sk"><div><b>${s.n}</b><span>${s.p}%</span></div><div class="bar"><i style="--p:${s.p}%"></i></div></div>`).join('')}</div>`;

$('#projBody').innerHTML = `<div class="grid">${D.projects.map(p => `<article class="card"><h3>${p.t}</h3><p>${p.d}</p>
  <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
  <div class="links"><a href="${p.live}" target="_blank" rel="noopener">Live demo</a><a href="${p.code}" target="_blank" rel="noopener">Source code</a></div></article>`).join('')}</div>`;

$('#hobBody').innerHTML = `<div class="grid hob">${D.hobbies.map(h => `<div class="card"><div class="em">${h.i}</div><b>${h.n}</b></div>`).join('')}</div>`;

$('#contactBody').innerHTML = `<div class="contact-grid">
  <div class="card info"><p>Have a project or an opportunity in mind? Send me a message.</p>
    <p><span>Email</span><a href="mailto:${D.email}">${D.email}</a></p>
    <p><span>Phone</span><a href="tel:${D.phone.replace(/\s/g, '')}">${D.phone}</a></p>
    <p><span>Location</span>${D.location}</p></div>
  <form class="card" id="form"><input id="fn" placeholder="Your name" required><input id="fe" type="email" placeholder="Your email" required>
    <textarea id="fm" rows="4" placeholder="Your message" required></textarea><button class="btn" type="submit">Send message</button></form></div>`;
$('#form').onsubmit = e => {
  e.preventDefault();
  location.href = `mailto:${D.email}?subject=${encodeURIComponent('Portfolio message from ' + $('#fn').value)}&body=${encodeURIComponent($('#fm').value + '\n\n' + $('#fn').value + ' (' + $('#fe').value + ')')}`;
};

$('#footBody').innerHTML = `<div class="flogo">${D.logo}</div><h3>${D.name}</h3>
  <div class="flinks">${ids.map(id => `<a href="#${id}">${cap(id)}</a>`).join('')}<a href="#contact">Contact</a></div>
  <div class="socials">${D.socials.map(s => `<a href="${s.u}" target="_blank" rel="noopener" title="${s.n}" aria-label="${s.n}">${s.l}</a>`).join('')}</div>
  <p class="copy">&copy; ${new Date().getFullYear()} ${D.name}. All rights reserved.</p><a class="up" href="#home">Back to top &uarr;</a>`;

/* typing effect */
let ri = 0, ci = 0, del = false;
(function type() {
  const w = D.roles[ri]; $('#role').textContent = w.slice(0, ci);
  if (!del && ci === w.length) { del = true; return setTimeout(type, 1600); }
  if (del && ci === 0) { del = false; ri = (ri + 1) % D.roles.length; }
  ci += del ? -1 : 1; setTimeout(type, del ? 45 : 90);
})();

/* reveal on scroll, skill bars, active menu link */
document.querySelectorAll('.card,.sk').forEach(n => n.classList.add('rv'));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
document.querySelectorAll('.rv').forEach(n => io.observe(n));
const links = [...document.querySelectorAll('#nav a')];
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
ids.forEach(id => so.observe($('#' + id)));

/* mobile menu and cursor glow */
$('#burger').onclick = () => document.body.classList.toggle('open');
links.forEach(a => a.addEventListener('click', () => document.body.classList.remove('open')));
addEventListener('pointermove', e => { $('#glow').style.transform = `translate(${e.clientX - 200}px,${e.clientY - 200}px)`; });