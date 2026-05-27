(function () {
    'use strict';
    document.documentElement.classList.add('js');

    const PHOTOS = ['1.jpg','2.jpg','5.jpg','6.jpg','7.jpg','9.jpg','8.jpg'];
    const CAPTIONS = ['笑容如初','温柔时光','自在如风','岁岁常欢','心动瞬间','最好的你','被光偏爱'];
    const STAR_NAME = '李梦格';

    window.addEventListener('load', () => {
        setTimeout(() => document.getElementById('preloader').classList.add('hide'), 500);
    });

    // GSAP
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('.reveal').forEach((el) => {
            gsap.to(el, {
                scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
                opacity: 1, y: 0, duration: 0.85, ease: 'power3.out'
            });
        });
        gsap.from('.hero-content > *', {
            opacity: 0,
            x: -24,
            duration: 0.9,
            stagger: 0.12,
            delay: 0.25,
            ease: 'power3.out'
        });
        gsap.from('.star-photo-wrap', { scale: 0.7, opacity: 0, duration: 1, delay: 0.5, ease: 'elastic.out(1, 0.6)' });
        gsap.to('.hero-bg-img', {
            scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
            y: 80, scale: 1.1
        });
    }

    // Nav highlight
    const navLinks = document.querySelectorAll('.nav-left a');
    const sections = document.querySelectorAll('section[id], header[id]');
    const navObs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
            }
        });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((s) => navObs.observe(s));

    // Countdown to midnight (today's celebration)
    function updateCountdown() {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        const diff = midnight - now;
        if (diff <= 0) return;
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const pad = (n) => String(n).padStart(2, '0');
        const el = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = pad(v); };
        el('cd-hours', h); el('cd-mins', m); el('cd-secs', s);
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    function showToast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 3200);
    }

    document.querySelectorAll('.card-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            showToast(btn.dataset.msg);
            spawnParticles(6, ['🎂','💛','🌾','✨','🌻','🎈']);
        });
    });

    // Particles
    function spawnParticles(count, icons) {
        const list = icons || ['🌾','🎂','💛','✨','🌻'];
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'cake-particle';
            p.textContent = list[Math.floor(Math.random() * list.length)];
            p.style.left = Math.random() * window.innerWidth + 'px';
            p.style.top = (window.innerHeight * 0.2 + Math.random() * 200) + 'px';
            p.style.fontSize = (1.2 + Math.random()) + 'rem';
            p.style.animationDuration = (2 + Math.random() * 2) + 's';
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 4000);
        }
    }

    document.getElementById('btn-sow')?.addEventListener('click', () => {
        spawnParticles(12, ['🌾','🎂','💛']);
        showToast('🌾 为' + STAR_NAME + '播下满屏祝福！生日快乐！');
    });
    document.getElementById('btn-cake')?.addEventListener('click', () => {
        spawnParticles(15, ['🎂','🎈','🎉','💛','✨']);
        showToast('🎂 ' + STAR_NAME + '，生日快乐！愿你被温柔包围～');
    });

    // Swiper
    if (typeof Swiper !== 'undefined') {
        new Swiper('.gallery-swiper', {
            effect: 'coverflow',
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: 'auto',
            loop: true,
            autoplay: { delay: 2500, disableOnInteraction: false },
            coverflowEffect: { rotate: 30, stretch: 0, depth: 100, modifier: 1, slideShadows: true },
            pagination: { el: '.swiper-pagination', clickable: true }
        });
    }

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCap = document.getElementById('lightbox-caption');
    let lbIndex = 0;

    function openLightbox(i) {
        lbIndex = i;
        lbImg.src = PHOTOS[i];
        lbCap.textContent = STAR_NAME + ' · ' + (CAPTIONS[i] || '');
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = '';
    }
    function lbNav(dir) {
        lbIndex = (lbIndex + dir + PHOTOS.length) % PHOTOS.length;
        lbImg.src = PHOTOS[lbIndex];
        lbCap.textContent = STAR_NAME + ' · ' + CAPTIONS[lbIndex];
    }

    document.querySelectorAll('.photo-grid-item').forEach((fig) => {
        fig.addEventListener('click', () => openLightbox(parseInt(fig.dataset.index, 10)));
    });
    document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    document.querySelector('.lightbox-prev')?.addEventListener('click', () => lbNav(-1));
    document.querySelector('.lightbox-next')?.addEventListener('click', () => lbNav(1));
    lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
        if (lightbox?.hidden) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lbNav(-1);
        if (e.key === 'ArrowRight') lbNav(1);
    });

    // Wish board
    const WISH_KEY = 'limengge_birthday_wishes';
    const wishList = document.getElementById('wish-list');
    const wishForm = document.getElementById('wish-form');

    function loadWishes() {
        try { return JSON.parse(localStorage.getItem(WISH_KEY) || '[]'); }
        catch { return []; }
    }
    function saveWishes(arr) { localStorage.setItem(WISH_KEY, JSON.stringify(arr.slice(0, 40))); }
    function escapeHtml(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
    function renderWishes() {
        if (!wishList) return;
        wishList.innerHTML = '';
        loadWishes().forEach((w) => {
            const li = document.createElement('li');
            li.innerHTML = '<strong>' + escapeHtml(w.name) + '</strong> 对梦格说：<p>' + escapeHtml(w.text) + '</p>';
            wishList.appendChild(li);
        });
    }
    renderWishes();
    wishForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('wish-name').value.trim();
        const text = document.getElementById('wish-text').value.trim();
        if (!name || !text) return;
        const arr = loadWishes();
        arr.unshift({ name, text, t: Date.now() });
        saveWishes(arr);
        renderWishes();
        wishForm.reset();
        showToast('💛 祝福已送给' + STAR_NAME + '！');
        spawnParticles(8, ['🎂','💛','🌾']);
    });

    // Three.js warm particles
    if (typeof THREE !== 'undefined') {
        const canvas = document.getElementById('hero-canvas');
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const count = 600;
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 14;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
            colors[i * 3] = 0.9 + Math.random() * 0.1;
            colors[i * 3 + 1] = 0.7 + Math.random() * 0.2;
            colors[i * 3 + 2] = 0.35 + Math.random() * 0.2;
        }
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const points = new THREE.Points(geo, new THREE.PointsMaterial({
            size: 0.07, vertexColors: true, transparent: true, opacity: 0.8
        }));
        scene.add(points);

        let mx = 0, my = 0;
        document.addEventListener('mousemove', (e) => {
            mx = (e.clientX / window.innerWidth - 0.5) * 2;
            my = (e.clientY / window.innerHeight - 0.5) * 2;
        });
        function animate() {
            requestAnimationFrame(animate);
            points.rotation.y += 0.001;
            points.rotation.x = my * 0.06;
            points.position.x = mx * 0.25;
            renderer.render(scene, camera);
        }
        animate();
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // Interactive field
    const fieldCanvas = document.getElementById('field-canvas');
    if (fieldCanvas) {
        const ctx = fieldCanvas.getContext('2d');
        const W = fieldCanvas.width, H = fieldCanvas.height;
        const stalks = [];
        const particles = [];
        for (let i = 0; i < 100; i++) {
            stalks.push({
                x: (i / 100) * W + Math.random() * 6,
                h: 70 + Math.random() * 100,
                phase: Math.random() * Math.PI * 2,
                speed: 0.02 + Math.random() * 0.02
            });
        }
        let mouseX = W / 2, mouseY = H / 2;
        fieldCanvas.addEventListener('mousemove', (e) => {
            const r = fieldCanvas.getBoundingClientRect();
            mouseX = (e.clientX - r.left) * (W / r.width);
            mouseY = (e.clientY - r.top) * (H / r.height);
        });
        fieldCanvas.addEventListener('click', (e) => {
            const r = fieldCanvas.getBoundingClientRect();
            const x = (e.clientX - r.left) * (W / r.width);
            const y = (e.clientY - r.top) * (H / r.height);
            for (let i = 0; i < 18; i++) {
                particles.push({
                    x, y,
                    vx: (Math.random() - 0.5) * 5,
                    vy: -2 - Math.random() * 4,
                    life: 1,
                    emoji: ['🎂','💛','🌾','✨'][Math.floor(Math.random() * 4)]
                });
            }
            showToast('🎂 送给梦格一粒生日麦种～');
        });
        function draw() {
            const grad = ctx.createLinearGradient(0, 0, 0, H);
            grad.addColorStop(0, '#c5d9a8');
            grad.addColorStop(0.5, '#7aab6e');
            grad.addColorStop(1, '#4a7a45');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, W, H);
            const t = Date.now() * 0.001;
            stalks.forEach((s) => {
                const dist = Math.hypot(mouseX - s.x, mouseY - (H - s.h));
                const bend = Math.max(0, 1 - dist / 140) * 22;
                const sway = Math.sin(t * s.speed * 50 + s.phase) * 6 + bend * (mouseX > s.x ? 1 : -1);
                ctx.strokeStyle = '#5a8f52';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(s.x, H);
                ctx.quadraticCurveTo(s.x + sway, H - s.h * 0.5, s.x + sway * 1.2, H - s.h);
                ctx.stroke();
                ctx.fillStyle = '#e8b86d';
                ctx.beginPath();
                ctx.ellipse(s.x + sway * 1.2, H - s.h - 3, 3, 7, 0, 0, Math.PI * 2);
                ctx.fill();
            });
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                if (p.emoji) {
                    ctx.font = '16px sans-serif';
                    ctx.globalAlpha = p.life;
                    ctx.fillText(p.emoji, p.x, p.y);
                    ctx.globalAlpha = 1;
                } else {
                    ctx.fillStyle = 'rgba(232, 184, 109, ' + p.life + ')';
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
                    ctx.fill();
                }
                p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.life -= 0.018;
                if (p.life <= 0) particles.splice(i, 1);
            }
            requestAnimationFrame(draw);
        }
        draw();
    }

    // Card tilt
    document.querySelectorAll('[data-tilt]').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = 'perspective(500px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg) translateY(-6px)';
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });

    // Portrait gentle pulse
    const photoWrap = document.querySelector('.star-photo-wrap');
    if (photoWrap && typeof gsap !== 'undefined') {
        gsap.to(photoWrap, {
            scale: 1.03,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }

    console.log('%c🎂 李梦格 · 生日快乐！相信土地的力量，也相信你的光芒 🌾', 'color:#e8b86d;font-size:14px;background:#3d5c38;padding:8px 16px;');
})();
