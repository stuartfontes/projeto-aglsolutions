/* === HEADER SCROLL === */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* === MOBILE MENU === */
const menuBtn   = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
let menuOpen = false;
menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileNav.classList.toggle('open', menuOpen);
    const spans = menuBtn.querySelectorAll('span');
    if (menuOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
});
document.querySelectorAll('.mobile-nav__link').forEach(link => {
    link.addEventListener('click', () => {
        menuOpen = false;
        mobileNav.classList.remove('open');
        menuBtn.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
});

/* === SMOOTH SCROLL === */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
});

/* ===========================
   TYPEWRITER
   =========================== */
const typewriterEl = document.getElementById('typewriter');
const words = ['Periféricos', 'Celulares', 'Assistência'];
let wordIdx = 0;
let charIdx = 0;
let deleting = false;
let twPaused = false;

function typeStep() {
    const currentWord = words[wordIdx];
    if (!deleting) {
        charIdx++;
        typewriterEl.textContent = currentWord.slice(0, charIdx);
        if (charIdx === currentWord.length) {
            deleting = true;
            setTimeout(typeStep, 1800); // pausa antes de apagar
            return;
        }
        setTimeout(typeStep, 90 + Math.random() * 40);
    } else {
        charIdx--;
        typewriterEl.textContent = currentWord.slice(0, charIdx);
        if (charIdx === 0) {
            deleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            setTimeout(typeStep, 320);
            return;
        }
        setTimeout(typeStep, 48 + Math.random() * 20);
    }
}
// inicia após um breve delay
setTimeout(typeStep, 900);

/* ===========================
   CONTADOR ANIMADO
   =========================== */
function animateCounter(el, target, suffix, duration) {
    const start = performance.now();
    const startVal = 0;

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easing out expo
        const eased = 1 - Math.pow(2, -10 * progress);
        const current = Math.round(eased * target);

        // formata o número
        let display = current >= 1000
            ? '+' + (current / 1000).toFixed(current >= 2000 ? 0 : 0) + ' mil'
            : (suffix === '+' ? '+' : '') + current;

        if (suffix === '%') display = current + '%';
        if (target === 2000) display = '+' + Math.round(eased * 2) + ' mil';
        if (target === 200)  display = '+' + current;

        el.textContent = display;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = (suffix === '%' ? target + '%' : suffix === '+' ? '+' + target : target);
        // fix final display
        if (target === 2000 && progress >= 1) el.textContent = '+2 mil';
        if (target === 200  && progress >= 1) el.textContent = '+200';
        if (target === 98   && progress >= 1) el.textContent = '90%';
    }
    requestAnimationFrame(update);
}

let countersStarted = false;
const heroStats = document.getElementById('heroStats');

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            document.querySelectorAll('.hero__stat-num').forEach(el => {
                const target = parseInt(el.dataset.target);
                const suffix = el.dataset.suffix || '';
                animateCounter(el, target, suffix, 1800);
            });
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.4 });

if (heroStats) statsObserver.observe(heroStats);

/* === REVEAL ON SCROLL === */
function autoTagReveals() {
    const selectors = ['.section-header','.section-tag','.section-title','.section-desc','.cat-section','.cat-section__header','.quem-somos__title','.quem-somos__body p','.stat','.contato__item','.contato__form-area','.catalogo__tabs','.catalogo__tab','.produto-card'];
    selectors.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => {
            if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
        });
    });
    document.querySelectorAll('.quem-somos__label').forEach(el => el.setAttribute('data-reveal', 'left'));
    document.querySelectorAll('.quem-somos__content').forEach(el => el.setAttribute('data-reveal', 'right'));
    document.querySelectorAll('.contato__info').forEach(el => el.setAttribute('data-reveal', 'left'));
    document.querySelectorAll('.footer__brand').forEach(el => el.setAttribute('data-reveal', 'left'));
    document.querySelectorAll('.footer__nav').forEach(el => el.setAttribute('data-reveal', 'right'));
}
autoTagReveals();

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const parent   = entry.target.parentElement;
        const siblings = [...parent.querySelectorAll('[data-reveal]')].filter(el => el.parentElement === parent);
        const delay    = siblings.indexOf(entry.target) * 0.08;
        entry.target.style.transitionDelay = `${delay}s`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

/* === TAB SWITCHER === */
const tabs   = document.querySelectorAll('.catalogo__tab');
const panels = document.querySelectorAll('.catalogo__panel');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`panel-${target}`).classList.add('active');
        setTimeout(() => {
            document.querySelectorAll('[data-reveal]:not(.visible)').forEach(el => revealObserver.observe(el));
        }, 50);
    });
});

/* === CAROUSELS === */
class Carousel {
    constructor(id) {
        this.el      = document.getElementById(`carousel-${id}`);
        this.prevBtn = document.querySelector(`.carousel-btn.prev[data-carousel="${id}"]`);
        this.nextBtn = document.querySelector(`.carousel-btn.next[data-carousel="${id}"]`);
        this.index   = 0;
        this.gap     = 20;
        if (!this.el) return;
        this.cards = this.el.querySelectorAll('.produto-card');
        this.count = this.cards.length;
        this.calculate();
        this.bindEvents();
        window.addEventListener('resize', () => this.calculate(), { passive: true });
    }
    calculate() {
        if (!this.cards.length) return;
        this.cardWidth = this.cards[0].offsetWidth;
        const visible  = Math.floor((this.el.parentElement.offsetWidth + this.gap) / (this.cardWidth + this.gap));
        this.maxIndex  = Math.max(0, this.count - visible);
        this.index     = Math.min(this.index, this.maxIndex);
        this.render();
    }
    render() {
        this.el.style.transform = `translateX(-${this.index * (this.cardWidth + this.gap)}px)`;
        if (this.prevBtn) this.prevBtn.style.opacity = this.index === 0 ? '0.35' : '1';
        if (this.nextBtn) this.nextBtn.style.opacity = this.index >= this.maxIndex ? '0.35' : '1';
    }
    next() { if (this.index < this.maxIndex) { this.index++; this.render(); } }
    prev() { if (this.index > 0) { this.index--; this.render(); } }
    bindEvents() {
        this.nextBtn?.addEventListener('click', () => this.next());
        this.prevBtn?.addEventListener('click', () => this.prev());
        let startX = 0, dragging = false;
        this.el.addEventListener('mousedown',  e => { dragging = true; startX = e.pageX; this.el.style.cursor = 'grabbing'; });
        this.el.addEventListener('touchstart', e => { startX = e.touches[0].pageX; }, { passive: true });
        this.el.addEventListener('mouseup', e => {
            if (!dragging) return;
            dragging = false; this.el.style.cursor = '';
            const diff = startX - e.pageX;
            if (Math.abs(diff) > 50) diff > 0 ? this.next() : this.prev();
        });
        this.el.addEventListener('touchend', e => {
            const diff = startX - e.changedTouches[0].pageX;
            if (Math.abs(diff) > 50) diff > 0 ? this.next() : this.prev();
        }, { passive: true });
        this.el.addEventListener('mouseleave', () => { dragging = false; this.el.style.cursor = ''; });
    }
}
const carouselIds = ['capas','peliculas','fones-mobile','carregadores','mouse','teclado','headset','fones-pc'];
const carousels   = {};
carouselIds.forEach(id => { carousels[id] = new Carousel(id); });
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        requestAnimationFrame(() => carouselIds.forEach(id => carousels[id]?.calculate()));
    });
});

/* === ACTIVE NAV === */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
sections.forEach(s => {
    new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.toggle('active-nav', link.getAttribute('href') === `#${entry.target.id}`));
            }
        });
    }, { threshold: 0.4 }).observe(s);
});

/* === ENVELOPE === */
const envelope = document.getElementById('envelope');
if (envelope) {
    let closeTimer = null;
    const openEnvelope  = () => { clearTimeout(closeTimer); envelope.classList.add('open'); };
    const closeEnvelope = () => { closeTimer = setTimeout(() => envelope.classList.remove('open'), 200); };
    envelope.addEventListener('mouseenter', openEnvelope);
    envelope.addEventListener('mouseleave', closeEnvelope);
    envelope.querySelector('.envelope__letter')?.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    let envelopeOpen = false;
    envelope.addEventListener('touchstart', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON') return;
        e.preventDefault();
        envelopeOpen = !envelopeOpen;
        envelope.classList.toggle('open', envelopeOpen);
    }, { passive: false });
}

/* === FORMULÁRIO ENVELOPE → WHATSAPP === */
const envelopeSendBtn = document.querySelector('.envelope__send');
if (envelopeSendBtn) {
    envelopeSendBtn.addEventListener('click', function (e) {
        e.preventDefault();

        const fields = document.querySelectorAll('.envelope__letter-inner input, .envelope__letter-inner textarea');
        const nome     = fields[0]?.value.trim();
        const email    = fields[1]?.value.trim();
        const mensagem = fields[2]?.value.trim();

        if (!nome || !email || !mensagem) {
            alert('Por favor, preencha todos os campos antes de enviar.');
            return;
        }

        const texto = `Olá! Vim através do site da AGL Solutions e gostaria de entrar em contato.\n\n Nome: ${nome}\n Número: ${email}\n Mensagem: ${mensagem}`;
        const encoded = encodeURIComponent(texto);
        const url = `https://wa.me/5511976794743?text=${encoded}`;

        window.open(url, '_blank');
    });
}

/* === RELÓGIO DO MOCKUP === */
function updatePhoneClock() {
    const timeEl = document.querySelector('.phone-status__time');
    if (!timeEl) return;
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    timeEl.textContent = `${h}:${m}`;
}

updatePhoneClock();
setInterval(updatePhoneClock, 10000);

/* === STATUS DA LOJA === */
function updateStoreStatus() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const time = hour + minute / 60;

    const schedule = {
        weekday: { open: 8, close: 18 },
        saturday: { open: 8, close: 13 }
    };

    let isOpen = false;

    if (day >= 1 && day <= 5) {
        isOpen = time >= schedule.weekday.open && time < schedule.weekday.close;
    } else if (day === 6) {
        isOpen = time >= schedule.saturday.open && time < schedule.saturday.close;
    }

    // badge do footer
    const badge = document.getElementById('store-status');
    if (badge) {
        badge.textContent = isOpen ? 'Entre em contato, estamos atendendo' : 'Entre em contato, retornaremos';
        badge.className = 'store-status ' + (isOpen ? 'store-status--open' : 'store-status--closed');
    }

    // badge do phone mockup
    const phoneBadge = document.getElementById('phone-store-status');
    if (phoneBadge) {
        phoneBadge.textContent = isOpen ? 'Estamos atendendo!' : 'Encerramos os atendimentos!';
        phoneBadge.className = 'phone-store-status ' + (isOpen ? 'phone-store-status--open' : 'phone-store-status--closed');
    }
}

updateStoreStatus();
setInterval(updateStoreStatus, 60000);

/* === MODAL DE PRODUTO === */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalSlides  = document.getElementById('modalSlides');
const modalDots    = document.getElementById('modalDots');
const modalPrev    = document.getElementById('modalPrev');
const modalNext    = document.getElementById('modalNext');

let modalSlideIndex = 0;
let modalTotal = 0;

function openModal(card) {
    const nome   = card.querySelector('.produto-card__name')?.textContent.trim();
    const cat    = card.querySelector('.produto-card__cat')?.textContent.trim();
    const desc   = card.querySelector('.produto-card__detail')?.textContent.trim();
    const preco  = card.dataset.preco || '—';
    const imgs   = (card.dataset.imagens || card.querySelector('.produto-card__img img')?.src || '').split(',').map(s => s.trim()).filter(Boolean);

    document.getElementById('modalCat').textContent   = cat;
    document.getElementById('modalName').textContent  = nome;
    document.getElementById('modalDesc').textContent  = desc;
    document.getElementById('modalPrice').textContent = preco;

    const texto = `Olá! Vim através do site da AGL Solutions e tenho interesse no produto: ${nome}`;
    document.getElementById('modalWpp').href = `https://wa.me/5511976794743?text=${encodeURIComponent(texto)}`;

    modalSlides.innerHTML = imgs.map(src => `
        <div class="modal__slide"><img src="${src}" alt="${nome}"></div>
    `).join('');

    modalTotal = imgs.length;
    modalSlideIndex = 0;

    modalDots.innerHTML = imgs.map((_, i) => `
        <div class="modal__dot${i === 0 ? ' active' : ''}" data-index="${i}"></div>
    `).join('');

    modalDots.querySelectorAll('.modal__dot').forEach(dot => {
        dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
    });

    modalPrev.style.display = modalTotal <= 1 ? 'none' : 'flex';
    modalNext.style.display = modalTotal <= 1 ? 'none' : 'flex';

    renderModalSlide();
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

function goToSlide(index) {
    modalSlideIndex = index;
    renderModalSlide();
}

function renderModalSlide() {
    modalSlides.style.transform = `translateX(-${modalSlideIndex * 100}%)`;
    modalDots.querySelectorAll('.modal__dot').forEach((d, i) => {
        d.classList.toggle('active', i === modalSlideIndex);
    });
}

modalPrev.addEventListener('click', () => {
    modalSlideIndex = (modalSlideIndex - 1 + modalTotal) % modalTotal;
    renderModalSlide();
});
modalNext.addEventListener('click', () => {
    modalSlideIndex = (modalSlideIndex + 1) % modalTotal;
    renderModalSlide();
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

let mTouchStartX = 0;
modalSlides.addEventListener('touchstart', e => { mTouchStartX = e.touches[0].pageX; }, { passive: true });
modalSlides.addEventListener('touchend', e => {
    const diff = mTouchStartX - e.changedTouches[0].pageX;
    if (Math.abs(diff) > 40) {
        modalSlideIndex = diff > 0
            ? (modalSlideIndex + 1) % modalTotal
            : (modalSlideIndex - 1 + modalTotal) % modalTotal;
        renderModalSlide();
    }
}, { passive: true });

document.querySelectorAll('.produto-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', e => {
        if (e.target.classList.contains('produto-card__contato')) return;
        openModal(card);
    });
});