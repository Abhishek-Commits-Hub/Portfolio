const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const svg = id => `<svg class="svg" aria-hidden="true"><use href="#${id}"/></svg>`;

// Featured Projects (replace url with your live demo or repo links)
const projects = [
    {
        title: 'Brightpath Academy',
        tag: 'Concept · Coaching Website',
        desc: 'Educational site with courses, toppers filter, batch timings and counselling form.',
        img: 'assets/project-coaching.png',
        url: 'https://abhishek-commits-hub.github.io/CoachingWebsite/'
    },
    {
        title: 'IronPeak Fitness',
        tag: 'Concept · Gym Website',
        desc: 'Dark personal training landing page with programs, process steps and booking modal.',
        img: 'assets/project-gym.png',
        url: 'https://abhishek-commits-hub.github.io/GymWebsite/'
    },
    {
        title: 'Spice Haveli',
        tag: 'Concept · Restaurant Website',
        desc: 'Interactive menu with category filters, running order bag and table booking.',
        img: 'assets/project-restaurant.png',
        url: 'https://abhishek-commits-hub.github.io/RestaurantWebsite/'
    },
    {
        title: 'Crown Barbershop',
        tag: 'Concept · Salon Website',
        desc: 'Editorial grooming site with service slider, pricing list and appointment modal.',
        img: 'assets/project-salon.png',
        url: 'https://abhishek-commits-hub.github.io/SalonWebsite/'
    }
];

$('#projects').innerHTML = projects.map(p => `
  <a class="project-card reveal" href="${p.url}" target="_blank" rel="noopener">
    <div class="project-bg" style="--img:url(${p.img})"></div>
    <div class="project-info">
      <div>
        <small>${p.tag}</small>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
      <span class="circle-go" aria-hidden="true">${svg('i-arrow-ur')}</span>
    </div>
  </a>`).join('');

// Core Capabilities
const capabilities = [
    ['i-screen', 'Responsive Website Dev', 'Mobile-first layouts that adapt cleanly across phones, tablets and desktops.'],
    ['i-code', 'Frontend Web Dev', 'Semantic HTML5, modern CSS3 and clean, maintainable JavaScript.'],
    ['i-layout', 'Landing Page Design & Dev', 'High-clarity business pages structured to turn visitors into enquiries.'],
    ['i-layers', 'Portfolio Website Dev', 'Personal brand sites tailored for students, freelancers and creators.'],
    ['i-cursor', 'Website UI Implementation', 'Translating visual designs and references into pixel-accurate interfaces.'],
    ['i-phone', 'Interactive JS Sites', 'Filters, sliders, modals, forms and smooth scroll-driven interactions.']
];

$('#cap-grid').innerHTML = capabilities.map(([ic, title, desc]) => `
  <div class="cap-item">
    ${svg(ic)}
    <div><h3>${title}</h3><p>${desc}</p></div>
  </div>`).join('');

// Tools & Technologies
const tools = [
    ['H5', 'HTML5'], ['C3', 'CSS3'], ['JS', 'JavaScript'],
    ['JV', 'Java'], ['C+', 'C / C++'], ['DS', 'DSA'],
    ['GT', 'Git'], ['GH', 'GitHub'], ['UI', 'Responsive UI']
];

$('#tools-grid').innerHTML = tools.map(([code, name]) => `
  <div class="tool-chip"><b>${code}</b><span>${name}</span></div>`).join('');

// Education & Certifications
const education = [
    ['i-cap', 'B.Tech in Computer Science & Engineering', 'BIT Sindri · Batch 2025 · HnCC Member & Hackatron Volunteer'],
    ['i-brief', 'Web Development Internship', 'ApexPlanet · Hands-on frontend & web development'],
    ['i-award', 'Deloitte Technology Job Simulation', 'Forage · April 2026'],
    ['i-award', 'Introduction to Generative AI Studio', 'Simplilearn · April 2026']
];

$('#edu-list').innerHTML = education.map(([ic, title, sub]) => `
  <li>${svg(ic)}<div><strong>${title}</strong><span>${sub}</span></div></li>`).join('');

// Process
const process = [
    ['01', 'Discover', 'Understand business goals, target users and page requirements.', 'i-search'],
    ['02', 'Plan', 'Structure sections, content flow and responsive breakpoints.', 'i-target'],
    ['03', 'Design UI', 'Set typography, spacing, contrast and visual hierarchy.', 'i-pen'],
    ['04', 'Develop', 'Build cleanly with semantic HTML, CSS Grid/Flexbox and JS.', 'i-code'],
    ['05', 'Deliver', 'Test across devices, refine animations and prepare for launch.', 'i-rocket']
];

$('#process-list').innerHTML = process.map(([num, name, desc, ic]) => `
  <li>
    <span class="step-num">${num}<b>${name}</b></span>
    <p>${desc}</p>
    ${svg(ic)}
  </li>`).join('');

// Mobile menu
const navLinks = $('.nav-links'), menuBtn = $('#menu-btn');
const setMenu = open => {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
};
menuBtn.onclick = () => setMenu(!navLinks.classList.contains('open'));
navLinks.onclick = e => { if (e.target.closest('a')) setMenu(false); };

// Active link on scroll
const sections = [...$$('.nav-links a')];
function updateNav() {
    let current = sections[0];
    sections.forEach(a => {
        const el = $(a.getAttribute('href'));
        if (el && el.getBoundingClientRect().top <= 160) current = a;
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
    }
    sections.forEach(a => a.classList.toggle('active', a === current));
}
addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Modal & Contact Form
const modal = $('#modal');
$$('[data-contact]').forEach(b => b.onclick = () => {
    $('#form-status').textContent = '';
    modal.showModal();
});
$('#close-modal').onclick = () => modal.close();

$('#contact-form').onsubmit = e => {
    e.preventDefault();
    $('#form-status').textContent = 'Demo form: connect Formspree or Web3Forms to receive emails directly, or use Email / WhatsApp above.';
};

// Copy Email Toast
let toastTimer;
$('#copy-email').onclick = async () => {
    try {
        await navigator.clipboard.writeText('abhishekdutta.contact@gmail.com');
        $('#toast').textContent = 'Email copied to clipboard';
    } catch {
        $('#toast').textContent = 'abhishekdutta.contact@gmail.com';
    }
    $('#toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2200);
};

// Scroll Reveal
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    }), { threshold: 0.1 });
    $$('.reveal').forEach(el => observer.observe(el));
}

$('#year').textContent = new Date().getFullYear();

// ===== Interactions =====
{
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = matchMedia('(pointer: fine)').matches;

    // Stagger order
    $$('.stats-bar, .cap-grid, .tools-grid, .edu-list, .process-strip').forEach(group =>
        [...group.children].forEach((item, i) => item.style.setProperty('--i', i)));

    // Scroll progress bar
    const bar = document.createElement('div');
    bar.className = 'progress';
    document.body.append(bar);
    const updateBar = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', updateBar, { passive: true });
    updateBar();

    if (!calm) {
        // Count-up numbers
        const counter = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            counter.unobserve(target);
            const end = Number(target.dataset.count);
            const suffix = target.textContent.replace(/[0-9]/g, '');
            const start = performance.now();
            const tick = now => {
                const p = Math.max(0, Math.min((now - start) / 1200, 1));
                target.textContent = Math.round(end * p) + suffix;
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }), { threshold: 0.6 });
        $$('[data-count]').forEach(el => counter.observe(el));
    }

    if (!calm && mouse) {
        // Card tilt and spotlight
        $$('.project-card').forEach(card => {
            card.addEventListener('pointermove', e => {
                const box = card.getBoundingClientRect();
                const x = (e.clientX - box.left) / box.width;
                const y = (e.clientY - box.top) / box.height;
                card.style.setProperty('--x', `${x * 100}%`);
                card.style.setProperty('--y', `${y * 100}%`);
                card.style.transform =
                    `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
            });
            card.addEventListener('pointerleave', () => card.style.transform = '');
        });

        // Portrait follows the mouse slightly
        const hero = $('.hero'), photo = $('.portrait-wrap img');
        hero.addEventListener('pointermove', e => {
            const x = (e.clientX / innerWidth - 0.5) * 12;
            const y = (e.clientY / innerHeight - 0.5) * 8;
            photo.style.translate = `${x}px ${y}px`;
        });
        hero.addEventListener('pointerleave', () => photo.style.translate = '');
    }
}