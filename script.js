/* ============================================
   GANI — Portfolio JavaScript v5
   Minimal UI · Neumorphism · Immersive 3D
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------------------------------
  // LOADER
  // ------------------------------------------------------------------
  const loaderOverlay = document.getElementById('loaderOverlay');
  const loaderBismillah = document.getElementById('loaderBismillah');
  const loaderName = document.getElementById('loaderName');

  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    if (loaderBismillah) loaderBismillah.classList.add('show');
    if (loaderName) loaderName.classList.add('show');
  });

  setTimeout(() => {
    if (loaderOverlay) loaderOverlay.classList.add('hidden');
    setTimeout(() => {
      if (loaderOverlay) loaderOverlay.style.display = 'none';
      document.body.style.overflow = '';
      revealHero();
    }, 1300);
  }, 2600);

  // ------------------------------------------------------------------
  // SCROLL PROGRESS BAR
  // ------------------------------------------------------------------
  const progressBar = document.getElementById('scrollProgressBar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
    }, { passive: true });
  }

  // ------------------------------------------------------------------
  // HERO ENTRANCE
  // ------------------------------------------------------------------
  function revealHero() {
    const label  = document.getElementById('heroLabel');
    const words  = document.querySelectorAll('.hero-word');
    const origin = document.getElementById('heroOrigin');
    const hint   = document.querySelector('.hero-scroll-hint');

    if (label) label.classList.add('in');

    words.forEach((w, i) => {
      setTimeout(() => w.classList.add('in'), 200 + i * 200);
    });

    if (origin) setTimeout(() => origin.classList.add('in'), 1000);
    if (hint)   setTimeout(() => hint.classList.add('in'),   1600);
  }

  // ------------------------------------------------------------------
  // NAV — scroll state + mobile drawer
  // ------------------------------------------------------------------
  const nav = document.getElementById('mainNav');
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function handleNavScroll() {
    const y = window.scrollY;
    if (y > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        navToggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ------------------------------------------------------------------
  // SMOOTH SCROLL
  // ------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ------------------------------------------------------------------
  // SCROLL REVEAL — general elements (.reveal-up)
  // ------------------------------------------------------------------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -6% 0px'
  });

  document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

  // ------------------------------------------------------------------
  // MANIFESTO LINES — staggered reveal
  // ------------------------------------------------------------------
  const manifestoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        manifestoObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.6,
    rootMargin: '0px 0px -5% 0px'
  });

  document.querySelectorAll('.reveal-line').forEach((line, i) => {
    line.style.transitionDelay = `${i * 0.08}s`;
    manifestoObserver.observe(line);
  });

  // ------------------------------------------------------------------
  // PARALLAX — hero image + section images
  // ------------------------------------------------------------------
  const heroImg = document.querySelector('.parallax-hero');

  if (heroImg && window.matchMedia('(min-width: 900px)').matches) {
    let ticking = false;

    function heroParallax() {
      const scrollY = window.scrollY;
      const heroH = window.innerHeight;
      if (scrollY > heroH) return;
      const shift = scrollY * 0.25;
      heroImg.style.transform = `translateY(${shift}px)`;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          heroParallax();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    heroParallax();
  }

  const sectionParallaxImg = document.querySelector('.parallax-section-img');
  if (sectionParallaxImg && window.matchMedia('(min-width: 900px)').matches) {
    let ticking2 = false;

    function sectionParallax() {
      const rect = sectionParallaxImg.closest('.fullscreen-image-section').getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shift = (progress - 0.5) * 80;
      sectionParallaxImg.style.transform = `translateY(${shift}px)`;
    }

    window.addEventListener('scroll', () => {
      if (!ticking2) {
        requestAnimationFrame(() => {
          sectionParallax();
          ticking2 = false;
        });
        ticking2 = true;
      }
    }, { passive: true });

    sectionParallax();
  }

  // ------------------------------------------------------------------
  // CUSTOM CURSOR — desktop only
  // ------------------------------------------------------------------
  const cursorDot  = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.transform = `translate(${mx - 2.5}px, ${my - 2.5}px)`;
    });

    function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      cursorRing.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverEls = document.querySelectorAll('a, button, .g-item, .ed-media, .reel-frame, .stat-card, .philosophy-card, .principle-card, .brand-card, .outfit-nav-btn, .outfit-randomize');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
    });
  } else {
    if (cursorDot)  cursorDot.style.display  = 'none';
    if (cursorRing) cursorRing.style.display = 'none';
  }

  // ------------------------------------------------------------------
  // MAGNETIC BUTTON
  // ------------------------------------------------------------------
  function initMagnetic(selector, strength = 0.35) {
    document.querySelectorAll(selector).forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width  / 2;
        const cy = rect.top  + rect.height / 2;
        const dx = (e.clientX - cx) * strength;
        const dy = (e.clientY - cy) * strength;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        el.style.transform  = '';
        setTimeout(() => { el.style.transition = ''; }, 700);
      });
      el.addEventListener('mouseenter', () => {
        el.style.transition = 'transform 0.1s linear';
      });
    });
  }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    initMagnetic('.cta-link', 0.28);
    initMagnetic('.play-circle', 0.22);
  }

  // ------------------------------------------------------------------
  // REEL — keyboard accessibility
  // ------------------------------------------------------------------
  const reelFrame = document.getElementById('reelFrame');
  if (reelFrame) {
    reelFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        reelFrame.click();
      }
    });
  }

  // ------------------------------------------------------------------
  // ANIMATED STATS COUNTER
  // ------------------------------------------------------------------
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        animateCounter(el, target);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statsObserver.observe(el));

  function animateCounter(el, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ------------------------------------------------------------------
  // 3D PROFILE CARD — Mouse tilt (neumorphic depth)
  // ------------------------------------------------------------------
  const aboutCard = document.getElementById('aboutCard');
  if (aboutCard && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cardInner = aboutCard.querySelector('.profile-card-inner');

    aboutCard.addEventListener('mousemove', (e) => {
      const rect = aboutCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateX = (y - 0.5) * -10; // -5 to 5 degrees
      const rotateY = (x - 0.5) * 10;  // -5 to 5 degrees

      cardInner.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    aboutCard.addEventListener('mouseleave', () => {
      cardInner.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      cardInner.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
      setTimeout(() => {
        cardInner.style.transition = '';
      }, 600);
    });

    aboutCard.addEventListener('mouseenter', () => {
      cardInner.style.transition = 'transform 0.1s linear';
    });
  }

  // ------------------------------------------------------------------
  // THREE.JS — Immersive 3D Background (Floating Particles)
  // ------------------------------------------------------------------
  function initBackground3D() {
    if (typeof THREE === 'undefined') return;

    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // --- Floating Particles ---
    const particleCount = 80;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      velocities[i * 3]     = (Math.random() - 0.5) * 0.008;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.008;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.005;

      sizes[i] = Math.random() * 2.5 + 0.5;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xA89F91,
      size: 1.2,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeometry, particleMaterial);
    scene.add(particles);

    // --- Geometric Ring (Islamic-inspired octagonal) ---
    const ringGeometry = new THREE.TorusGeometry(8, 0.08, 8, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xC4AA7E,
      transparent: true,
      opacity: 0.12,
      wireframe: true,
    });
    const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
    ring1.position.set(0, 0, -5);
    scene.add(ring1);

    const ring2 = ring1.clone();
    ring2.rotation.x = Math.PI / 3;
    ring2.material = ringMaterial.clone();
    ring2.material.opacity = 0.08;
    scene.add(ring2);

    const ring3 = ring1.clone();
    ring3.rotation.y = Math.PI / 3;
    ring3.material = ringMaterial.clone();
    ring3.material.opacity = 0.06;
    scene.add(ring3);

    // --- Connection Lines ---
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(particleCount * particleCount * 6);
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xA89F91,
      transparent: true,
      opacity: 0.06,
    });

    const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(linesMesh);

    // --- Mouse Interaction ---
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // --- Animation ---
    let time = 0;
    function animate() {
      requestAnimationFrame(animate);
      time += 0.003;

      // Update particle positions
      const pos = particlesGeometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3]     += velocities[i * 3];
        pos[i * 3 + 1] += velocities[i * 3 + 1];
        pos[i * 3 + 2] += velocities[i * 3 + 2];

        // Wrap around boundaries
        if (pos[i * 3] > 30)  pos[i * 3] = -30;
        if (pos[i * 3] < -30) pos[i * 3] = 30;
        if (pos[i * 3 + 1] > 30)  pos[i * 3 + 1] = -30;
        if (pos[i * 3 + 1] < -30) pos[i * 3 + 1] = 30;
        if (pos[i * 3 + 2] > 20)  pos[i * 3 + 2] = -20;
        if (pos[i * 3 + 2] < -20) pos[i * 3 + 2] = 20;
      }
      particlesGeometry.attributes.position.needsUpdate = true;

      // Update connection lines (limit to first 50 particles for perf)
      let lineIndex = 0;
      const maxDistance = 8;
      const lineCheckCount = Math.min(particleCount, 50);
      for (let i = 0; i < lineCheckCount; i++) {
        for (let j = i + 1; j < lineCheckCount; j++) {
          const dx = pos[i * 3] - pos[j * 3];
          const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
          const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance && lineIndex < linePositions.length / 6) {
            linePositions[lineIndex * 6]     = pos[i * 3];
            linePositions[lineIndex * 6 + 1] = pos[i * 3 + 1];
            linePositions[lineIndex * 6 + 2] = pos[i * 3 + 2];
            linePositions[lineIndex * 6 + 3] = pos[j * 3];
            linePositions[lineIndex * 6 + 4] = pos[j * 3 + 1];
            linePositions[lineIndex * 6 + 5] = pos[j * 3 + 2];
            lineIndex++;
          }
        }
      }
      // Clear remaining
      for (let i = lineIndex * 6; i < linePositions.length; i++) {
        linePositions[i] = 0;
      }
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.setDrawRange(0, lineIndex * 2);

      // Rotate rings
      ring1.rotation.z += 0.001;
      ring1.rotation.x = Math.sin(time) * 0.3;
      ring2.rotation.z -= 0.0008;
      ring2.rotation.y = Math.cos(time * 0.7) * 0.3;
      ring3.rotation.x += 0.0006;
      ring3.rotation.z = Math.sin(time * 0.5) * 0.2;

      // Mouse influence on camera (subtle)
      camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 2 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      // Scroll influence — push particles back as user scrolls
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      particles.rotation.y = scrollProgress * Math.PI * 0.5;
      particles.rotation.x = scrollProgress * 0.3;

      renderer.render(scene, camera);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  // ------------------------------------------------------------------
  // THREE.JS — About Section 3D (Floating Sacred Geometry)
  // ------------------------------------------------------------------
  function initAbout3D() {
    if (typeof THREE === 'undefined') return;

    const canvas = document.getElementById('aboutCanvas');
    if (!canvas) return;

    const container = canvas.parentElement;
    const w0 = container.clientWidth || window.innerWidth;
    const h0 = container.clientHeight || window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w0 / h0, 0.1, 100);
    camera.position.z = 20;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(w0, h0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // Create an octagonal star pattern (Islamic geometric art inspired)
    const starGroup = new THREE.Group();

    // Octagonal frame
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const nextAngle = ((i + 1) / 8) * Math.PI * 2;
      const radius = 6;

      const lineGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0),
        new THREE.Vector3(Math.cos(nextAngle) * radius, Math.sin(nextAngle) * radius, 0)
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xC4AA7E,
        transparent: true,
        opacity: 0.15
      });
      starGroup.add(new THREE.Line(lineGeom, lineMat));
    }

    // Inner star connections
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const oppositeAngle = ((i + 3) / 8) * Math.PI * 2;
      const radius = 6;

      const lineGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0),
        new THREE.Vector3(Math.cos(oppositeAngle) * radius, Math.sin(oppositeAngle) * radius, 0)
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xA89F91,
        transparent: true,
        opacity: 0.08
      });
      starGroup.add(new THREE.Line(lineGeom, lineMat));
    }

    // Concentric circles
    for (let r = 2; r <= 8; r += 2) {
      const circleGeom = new THREE.RingGeometry(r - 0.02, r, 64);
      const circleMat = new THREE.MeshBasicMaterial({
        color: 0xA89F91,
        transparent: true,
        opacity: 0.04,
        side: THREE.DoubleSide
      });
      const circle = new THREE.Mesh(circleGeom, circleMat);
      starGroup.add(circle);
    }

    scene.add(starGroup);

    // Floating dots
    const dotCount = 40;
    const dotGeom = new THREE.BufferGeometry();
    const dotPos = new Float32Array(dotCount * 3);
    const dotVel = new Float32Array(dotCount * 3);

    for (let i = 0; i < dotCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 8 + 2;
      dotPos[i * 3] = Math.cos(angle) * radius;
      dotPos[i * 3 + 1] = Math.sin(angle) * radius;
      dotPos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      dotVel[i * 3] = (Math.random() - 0.5) * 0.005;
      dotVel[i * 3 + 1] = (Math.random() - 0.5) * 0.005;
      dotVel[i * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }
    dotGeom.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));

    const dotMat = new THREE.PointsMaterial({
      color: 0xC4AA7E,
      size: 1.5,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    const dots = new THREE.Points(dotGeom, dotMat);
    scene.add(dots);

    let time = 0;
    let aboutVisible = true;

    // Only animate when about section is visible
    const aboutVisObs = new IntersectionObserver((entries) => {
      entries.forEach(e => { aboutVisible = e.isIntersecting; });
    }, { threshold: 0 });
    const aboutEl = document.getElementById('about');
    if (aboutEl) aboutVisObs.observe(aboutEl);

    function animate() {
      requestAnimationFrame(animate);
      if (!aboutVisible) return;
      time += 0.005;

      starGroup.rotation.z += 0.001;
      starGroup.rotation.x = Math.sin(time * 0.5) * 0.1;
      starGroup.rotation.y = Math.cos(time * 0.3) * 0.1;

      // Update dots
      const dPos = dotGeom.attributes.position.array;
      for (let i = 0; i < dotCount; i++) {
        dPos[i * 3] += dotVel[i * 3];
        dPos[i * 3 + 1] += dotVel[i * 3 + 1];
        dPos[i * 3 + 2] += dotVel[i * 3 + 2];

        const dist = Math.sqrt(dPos[i * 3] ** 2 + dPos[i * 3 + 1] ** 2);
        if (dist > 12) {
          dotVel[i * 3] *= -1;
          dotVel[i * 3 + 1] *= -1;
        }
      }
      dotGeom.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    }
    animate();

    // Only observe resize on the about section
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      const resizeObserver = new ResizeObserver(() => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(aboutSection);
    }
  }

  // ------------------------------------------------------------------
  // MIX & MATCH OUTFIT BUILDER
  // ------------------------------------------------------------------
  function initMixMatch() {
    const layers = {
      top: {
        el: document.getElementById('outfitTop'),
        nameEl: document.getElementById('topName'),
        dotsEl: document.getElementById('topDots'),
        current: 0,
        count: 0,
        items: []
      },
      bottom: {
        el: document.getElementById('outfitBottom'),
        nameEl: document.getElementById('bottomName'),
        dotsEl: document.getElementById('bottomDots'),
        current: 0,
        count: 0,
        items: []
      },
      shoes: {
        el: document.getElementById('outfitShoes'),
        nameEl: document.getElementById('shoesName'),
        dotsEl: document.getElementById('shoesDots'),
        current: 0,
        count: 0,
        items: []
      }
    };

    // Init items
    Object.keys(layers).forEach(key => {
      const layer = layers[key];
      if (!layer.el) return;
      layer.items = Array.from(layer.el.querySelectorAll('.outfit-img'));
      layer.count = layer.items.length;
    });

    function switchItem(layerKey, direction) {
      const layer = layers[layerKey];
      if (!layer.el || layer.count === 0) return;

      const oldIndex = layer.current;
      let newIndex = (oldIndex + direction + layer.count) % layer.count;
      if (newIndex === oldIndex) return;

      const oldImg = layer.items[oldIndex];
      const newImg = layer.items[newIndex];

      // Remove active from old
      oldImg.classList.remove('active');
      oldImg.style.opacity = '0';
      oldImg.style.position = 'absolute';
      oldImg.style.left = '50%';
      oldImg.style.transform = `translateX(${direction > 0 ? '-150%' : '150%'})`;

      // Show new
      newImg.style.position = 'relative';
      newImg.style.left = 'auto';
      newImg.style.opacity = '0';
      newImg.style.transform = `translateX(${direction > 0 ? '30px' : '-30px'})`;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          newImg.style.opacity = '1';
          newImg.style.transform = 'none';
          newImg.classList.add('active');
        });
      });

      layer.current = newIndex;

      // Update name
      if (layer.nameEl) {
        layer.nameEl.style.opacity = '0';
        setTimeout(() => {
          layer.nameEl.textContent = newImg.alt;
          layer.nameEl.style.opacity = '1';
        }, 200);
      }

      // Update dots
      if (layer.dotsEl) {
        const dots = layer.dotsEl.querySelectorAll('.outfit-dot');
        dots.forEach((d, i) => d.classList.toggle('active', i === newIndex));
      }
    }

    // Nav buttons
    document.querySelectorAll('.outfit-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const layerKey = btn.getAttribute('data-layer');
        const dir = parseInt(btn.getAttribute('data-dir'));
        switchItem(layerKey, dir);
      });
    });

    // Randomize
    const randomizeBtn = document.getElementById('outfitRandomize');
    if (randomizeBtn) {
      randomizeBtn.addEventListener('click', () => {
        Object.keys(layers).forEach(key => {
          const layer = layers[key];
          if (layer.count <= 1) return;
          let randomIndex;
          do {
            randomIndex = Math.floor(Math.random() * layer.count);
          } while (randomIndex === layer.current);

          const dir = randomIndex > layer.current ? 1 : -1;
          // We need to calculate how many steps to take
          const steps = randomIndex - layer.current;
          // Just directly set to the random index
          const oldImg = layer.items[layer.current];
          const newImg = layer.items[randomIndex];

          oldImg.classList.remove('active');
          oldImg.style.opacity = '0';
          oldImg.style.position = 'absolute';
          oldImg.style.left = '50%';
          oldImg.style.transform = 'translateX(-50%) scale(0.8)';

          newImg.style.position = 'relative';
          newImg.style.left = 'auto';
          newImg.style.opacity = '0';
          newImg.style.transform = 'scale(1.1)';

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              newImg.style.opacity = '1';
              newImg.style.transform = 'none';
              newImg.classList.add('active');
            });
          });

          layer.current = randomIndex;

          if (layer.nameEl) {
            layer.nameEl.style.opacity = '0';
            setTimeout(() => {
              layer.nameEl.textContent = newImg.alt;
              layer.nameEl.style.opacity = '1';
            }, 200);
          }

          if (layer.dotsEl) {
            const dots = layer.dotsEl.querySelectorAll('.outfit-dot');
            dots.forEach((d, i) => d.classList.toggle('active', i === randomIndex));
          }
        });
      });
    }

    // Touch/Swipe support for outfit display
    const outfitDisplay = document.getElementById('outfitDisplay');
    if (outfitDisplay) {
      let touchStartX = 0;
      let touchStartY = 0;
      let touchLayerKey = null;

      outfitDisplay.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        // Determine which layer based on Y position
        const rect = outfitDisplay.getBoundingClientRect();
        const relY = (e.touches[0].clientY - rect.top) / rect.height;
        if (relY < 0.4) touchLayerKey = 'top';
        else if (relY < 0.75) touchLayerKey = 'bottom';
        else touchLayerKey = 'shoes';
      }, { passive: true });

      outfitDisplay.addEventListener('touchend', (e) => {
        if (!touchLayerKey) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          switchItem(touchLayerKey, dx > 0 ? -1 : 1);
        }
        touchLayerKey = null;
      }, { passive: true });
    }
  }

  initMixMatch();

  // ------------------------------------------------------------------
  // INIT 3D SCENES
  // ------------------------------------------------------------------
  // Delay 3D init slightly to not block page load
  setTimeout(() => {
    initBackground3D();
    initAbout3D();
  }, 100);

});
