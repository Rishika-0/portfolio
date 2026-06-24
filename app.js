/* --------------------------------------------------------------------------
   DARK DIGITAL PAPERCRAFT PORTFOLIO INTERACTIVITY ENGINE
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // Set up Mobile Navigation Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // ------------------------------------------------------------------------
  // CUSTOM CURSOR TRAILING SYSTEM (Tactile Shadow Pointer)
  // ------------------------------------------------------------------------
  const cursor = document.getElementById('custom-cursor');
  const cursorGlow = document.getElementById('custom-cursor-glow');
  let mouseX = -100, mouseY = -100;
  let cursorX = -100, cursorY = -100;
  let glowX = -100, glowY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.28;
    cursorY += (mouseY - cursorY) * 0.28;
    if (cursor) {
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
    }

    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    if (cursorGlow) {
      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;
    }

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Highlight cursor on links and buttons
  const interactiveElements = document.querySelectorAll('a, button, .btn, .skills-card, .project-card, .mobile-menu-btn, .social-tag, .embossed-tag');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-link');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-link');
    });
  });

  // Magnetic Button Effect for Resume/Envelope download
  const magneticButtons = document.querySelectorAll('.btn-magnet');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const bound = btn.getBoundingClientRect();
      const x = e.clientX - bound.left - (bound.width / 2);
      const y = e.clientY - bound.top - (bound.height / 2);
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) translateY(10px)`; // keep original offset transform buffer
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px)`;
    });
  });

  // ------------------------------------------------------------------------
  // BACKGROUND: FALLING PAPER CONFETTI / FLAKES
  // ------------------------------------------------------------------------
  const bgCanvas = document.getElementById('bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');
  let bgParticles = [];
  const maxParticles = 40;

  function resizeBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBgCanvas();
  window.addEventListener('resize', resizeBgCanvas);

  // Initialize paper flakes
  for (let i = 0; i < maxParticles; i++) {
    bgParticles.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      width: Math.random() * 8 + 4,
      height: Math.random() * 8 + 4,
      speedY: Math.random() * 0.4 + 0.15,
      speedX: (Math.random() - 0.5) * 0.1,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.015,
      opacity: Math.random() * 0.3 + 0.1,
      color: Math.random() > 0.6 ? '#ffffff' : (Math.random() > 0.5 ? '#eadcc9' : '#f4ede2')
    });
  }

  let scrollDelta = 0;
  let lastScrollY = window.scrollY;

  function drawBackground() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    
    const currentScrollY = window.scrollY;
    scrollDelta = (currentScrollY - lastScrollY) * 0.2;
    lastScrollY = currentScrollY;
    scrollDelta *= 0.95;

    bgParticles.forEach(p => {
      p.y += p.speedY + (scrollDelta * 0.15);
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;

      // Wrap boundaries
      if (p.y > bgCanvas.height + 15) {
        p.y = -15;
        p.x = Math.random() * bgCanvas.width;
      } else if (p.y < -15) {
        p.y = bgCanvas.height + 15;
        p.x = Math.random() * bgCanvas.width;
      }
      if (p.x < -15) p.x = bgCanvas.width + 15;
      if (p.x > bgCanvas.width + 15) p.x = -15;

      bgCtx.save();
      bgCtx.globalAlpha = p.opacity;
      bgCtx.translate(p.x, p.y);
      bgCtx.rotate(p.rotation);
      bgCtx.fillStyle = p.color;
      
      // Shadow for paper depth
      bgCtx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      bgCtx.shadowBlur = 4;
      bgCtx.shadowOffsetY = 2;
      
      bgCtx.beginPath();
      bgCtx.rect(-p.width/2, -p.height/2, p.width, p.height);
      bgCtx.fill();
      bgCtx.restore();
    });

    requestAnimationFrame(drawBackground);
  }
  drawBackground();

  // ------------------------------------------------------------------------
  // HERO: 3D LOW-POLY ORIGAMI BRAIN / NEURAL CORE
  // ------------------------------------------------------------------------
  const rigCanvas = document.getElementById('rig-canvas');
  if (rigCanvas) {
    const rigCtx = rigCanvas.getContext('2d');
    let rigWidth = 0, rigHeight = 0;

    function resizeRig() {
      const rect = rigCanvas.getBoundingClientRect();
      rigCanvas.width = rect.width * window.devicePixelRatio;
      rigCanvas.height = rect.height * window.devicePixelRatio;
      rigWidth = rigCanvas.width;
      rigHeight = rigCanvas.height;
    }
    resizeRig();
    window.addEventListener('resize', resizeRig);

    let rotX = 0.3; 
    let rotY = 0.005;
    let currentAngleY = 0;

    const nodes = [];
    const brainFaces = [];
    
    const totalNodes = 18;
    for (let i = 0; i < totalNodes; i++) {
      const lat = Math.acos((i / (totalNodes - 1)) * 2 - 1);
      const lon = (5.5 * i) % (Math.PI * 2);
      
      const rX = 75 * Math.sin(lat) * Math.cos(lon);
      const rY = 55 * Math.sin(lat) * Math.sin(lon);
      const rZ = 55 * Math.cos(lat);
      
      let xOffset = rX > 0 ? 8 : -8;
      nodes.push({
        x: rX + xOffset,
        y: rY,
        z: rZ
      });
    }

    for (let i = 0; i < nodes.length; i++) {
      let distances = [];
      for (let j = 0; j < nodes.length; j++) {
        if (i === j) continue;
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y, nodes[i].z - nodes[j].z);
        distances.push({ idx: j, dist });
      }
      distances.sort((a, b) => a.dist - b.dist);
      brainFaces.push([i, distances[0].idx, distances[1].idx]);
    }

    function rotate3D(pts, angleY, angleX) {
      return pts.map(p => {
        let cosY = Math.cos(angleY), sinY = Math.sin(angleY);
        let x1 = p.x * cosY + p.z * sinY;
        let z1 = -p.x * sinY + p.z * cosY;

        let cosX = Math.cos(angleX), sinX = Math.sin(angleX);
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        return { x: x1, y: y2, z: z2 };
      });
    }

    function drawOrigamiBrain() {
      rigCtx.clearRect(0, 0, rigWidth, rigHeight);
      currentAngleY += rotY;

      const scale = Math.min(rigWidth, rigHeight) * 0.9;
      const fov = scale;
      const viewerDist = 280;

      function project(p3d) {
        const factor = fov / (viewerDist + p3d.z);
        return {
          x: p3d.x * factor + rigWidth / 2,
          y: p3d.y * factor + rigHeight / 2,
          z: p3d.z,
          factor: factor
        };
      }

      const rotated = rotate3D(nodes, currentAngleY, rotX);
      const projected = rotated.map(project);

      const faceMeta = brainFaces.map(face => {
        const v0 = projected[face[0]];
        const v1 = projected[face[1]];
        const v2 = projected[face[2]];

        const avgZ = (v0.z + v1.z + v2.z) / 3;
        
        const ax = v1.x - v0.x;
        const ay = v1.y - v0.y;
        const bx = v2.x - v0.x;
        const by = v2.y - v0.y;
        const normalZ = ax * by - ay * bx;

        return { face, avgZ, isFront: normalZ < 0 };
      });

      faceMeta.sort((a, b) => b.avgZ - a.avgZ);

      faceMeta.forEach(meta => {
        if (!meta.isFront) return;

        const v0 = projected[meta.face[0]];
        const v1 = projected[meta.face[1]];
        const v2 = projected[meta.face[2]];

        const lightIntensity = Math.floor(((meta.avgZ + 55) / 110) * 80) + 10;

        let color = '';
        if (lightIntensity > 55) {
          color = `rgba(255, 255, 255, 0.95)`;
        } else if (lightIntensity < 30) {
          color = `rgba(211, 107, 80, ${0.35 + (30 - lightIntensity) * 0.005})`; // Terracotta accent
        } else {
          color = `rgba(234, 220, 201, 0.85)`; // Sand shade
        }

        rigCtx.save();
        rigCtx.fillStyle = color;
        rigCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)'; // Light borders for dark mode
        rigCtx.lineWidth = 1;

        rigCtx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        rigCtx.shadowBlur = 3;
        rigCtx.shadowOffsetY = 2;

        rigCtx.beginPath();
        rigCtx.moveTo(v0.x, v0.y);
        rigCtx.lineTo(v1.x, v1.y);
        rigCtx.lineTo(v2.x, v2.y);
        rigCtx.closePath();
        rigCtx.fill();
        rigCtx.stroke();
        rigCtx.restore();
      });

      projected.forEach(p => {
        rigCtx.fillStyle = 'var(--color-terracotta)';
        rigCtx.beginPath();
        rigCtx.arc(p.x, p.y, 2 * p.factor, 0, Math.PI * 2);
        rigCtx.fill();
      });

      requestAnimationFrame(drawOrigamiBrain);
    }
    drawOrigamiBrain();
  }

  // ------------------------------------------------------------------------
  // PROJECT 1: LAYERED PAPERCRAFT HANDS (Gesture interpreter)
  // ------------------------------------------------------------------------
  const homophilyCanvas = document.getElementById('homophily-canvas');
  if (homophilyCanvas) {
    const ctx = homophilyCanvas.getContext('2d');
    let width = 0, height = 0;

    function resize() {
      const rect = homophilyCanvas.getBoundingClientRect();
      homophilyCanvas.width = rect.width;
      homophilyCanvas.height = rect.height;
      width = homophilyCanvas.width;
      height = homophilyCanvas.height;
    }
    resize();
    new ResizeObserver(resize).observe(homophilyCanvas);

    let mouseXOffset = 0;
    let mouseYOffset = 0;
    
    homophilyCanvas.addEventListener('mousemove', (e) => {
      const rect = homophilyCanvas.getBoundingClientRect();
      mouseXOffset = (e.clientX - rect.left - rect.width / 2) / 8;
      mouseYOffset = (e.clientY - rect.top - rect.height / 2) / 8;
    });

    homophilyCanvas.addEventListener('mouseleave', () => {
      mouseXOffset = 0;
      mouseYOffset = 0;
    });

    function drawHand(x, y, scale, angle, color, shadowOpacity) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      ctx.shadowColor = `rgba(0, 0, 0, ${shadowOpacity})`;
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 6;
      ctx.shadowOffsetX = 3;

      ctx.fillStyle = color;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'; // Light crease line
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(0, 80);
      ctx.lineTo(-30, 40);
      ctx.lineTo(-40, 20); 
      ctx.lineTo(-25, 10);
      ctx.lineTo(-15, 25);
      
      ctx.lineTo(-15, -40); 
      ctx.lineTo(-2, -40);
      ctx.lineTo(-2, 10);
      
      ctx.lineTo(2, -45); 
      ctx.lineTo(15, -45);
      ctx.lineTo(15, 10);
      
      ctx.lineTo(18, -35); 
      ctx.lineTo(30, -35);
      ctx.lineTo(30, 15);
      
      ctx.lineTo(33, -20); 
      ctx.lineTo(43, -20);
      ctx.lineTo(40, 45);
      
      ctx.lineTo(25, 80);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function animateHands() {
      ctx.clearRect(0, 0, width, height);

      // Creases lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(width/2, 0); ctx.lineTo(width/2, height);
      ctx.moveTo(0, height/2); ctx.lineTo(width, height/2);
      ctx.stroke();

      // Deep terracotta
      drawHand(width / 2 + mouseXOffset * 0.4, height / 2 + mouseYOffset * 0.4 + 10, 1.0, -0.15, 'var(--color-terracotta)', 0.35);

      // Sand
      drawHand(width / 2 + mouseXOffset * 0.7, height / 2 + mouseYOffset * 0.7, 0.95, 0.05, '#eadcc9', 0.25);

      // White paper
      drawHand(width / 2 + mouseXOffset * 1.1, height / 2 + mouseYOffset * 1.1 - 10, 0.9, 0.2, '#ffffff', 0.15);

      requestAnimationFrame(animateHands);
    }
    animateHands();
  }

  // ------------------------------------------------------------------------
  // PROJECT 2: STRUCTURAL CHARTS & RIBBONS (Gold Price)
  // ------------------------------------------------------------------------
  const papercraftCanvas = document.getElementById('papercraft-canvas');
  if (papercraftCanvas) {
    const ctx = papercraftCanvas.getContext('2d');
    let width = 0, height = 0;

    function resize() {
      const rect = papercraftCanvas.getBoundingClientRect();
      papercraftCanvas.width = rect.width;
      papercraftCanvas.height = rect.height;
      width = papercraftCanvas.width;
      height = papercraftCanvas.height;
    }
    resize();
    new ResizeObserver(resize).observe(papercraftCanvas);

    let ribbonPhase = 0;

    function drawPapercraftBar(x, y, w, h, depthColor, faceColor) {
      const d = 10;
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'; // Light borders for dark mode
      ctx.lineWidth = 1;

      ctx.fillStyle = faceColor;
      ctx.beginPath();
      ctx.rect(x, y - h, w, h);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(x, y - h);
      ctx.lineTo(x + d, y - h - d);
      ctx.lineTo(x + w + d, y - h - d);
      ctx.lineTo(x + w, y - h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = depthColor;
      ctx.beginPath();
      ctx.moveTo(x + w, y - h);
      ctx.lineTo(x + w + d, y - h - d);
      ctx.lineTo(x + w + d, y);
      ctx.lineTo(x + w, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawChartsAndRibbon() {
      ctx.clearRect(0, 0, width, height);
      ribbonPhase += 0.015;

      const yBaseline = height - 40;
      drawPapercraftBar(50, yBaseline, 25, 85, '#2e2a26', 'rgba(234, 220, 201, 0.4)');
      drawPapercraftBar(90, yBaseline, 25, 115, 'var(--color-terracotta)', 'rgba(211, 107, 80, 0.4)');
      drawPapercraftBar(130, yBaseline, 25, 60, '#2e2a26', 'rgba(234, 220, 201, 0.4)');

      const ribbonNodes = [];
      const steps = 7;
      const startX = 180;
      const gapX = (width - startX - 30) / steps;

      for (let i = 0; i <= steps; i++) {
        const x = startX + i * gapX;
        const wave = Math.sin(ribbonPhase + i * 0.9) * 20;
        const y = height/2 + wave;
        ribbonNodes.push({ x, y });
      }

      ctx.save();
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(ribbonNodes[0].x, ribbonNodes[0].y + 12);
      for (let i = 1; i < ribbonNodes.length; i++) {
        ctx.lineTo(ribbonNodes[i].x, ribbonNodes[i].y + 12);
      }
      ctx.stroke();
      ctx.restore();

      ctx.lineWidth = 8;
      
      ctx.strokeStyle = 'var(--color-terracotta)';
      ctx.beginPath();
      ctx.moveTo(ribbonNodes[0].x, ribbonNodes[0].y + 2);
      for (let i = 1; i < ribbonNodes.length; i++) {
        ctx.lineTo(ribbonNodes[i].x, ribbonNodes[i].y + 2);
      }
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(ribbonNodes[0].x, ribbonNodes[0].y - 2);
      for (let i = 1; i < ribbonNodes.length; i++) {
        ctx.lineTo(ribbonNodes[i].x, ribbonNodes[i].y - 2);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 0.5;
      ribbonNodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.stroke();
      });

      requestAnimationFrame(drawChartsAndRibbon);
    }
    drawChartsAndRibbon();
  }

  // ------------------------------------------------------------------------
  // PROJECT 2: UNFOLDING MAP (Roam app)
  // ------------------------------------------------------------------------
  const visionCanvas = document.getElementById('vision-canvas');
  if (visionCanvas) {
    const ctx = visionCanvas.getContext('2d');
    let width = 0, height = 0;

    function resize() {
      const rect = visionCanvas.getBoundingClientRect();
      visionCanvas.width = rect.width;
      visionCanvas.height = rect.height;
      width = visionCanvas.width;
      height = visionCanvas.height;
    }
    resize();
    new ResizeObserver(resize).observe(visionCanvas);

    let unfoldPhase = 0;
    let pinBob = 0;

    function drawOrigamiMap() {
      ctx.clearRect(0, 0, width, height);

      unfoldPhase += 0.015;
      pinBob = Math.sin(Date.now() * 0.003) * 6;

      const centerX = width / 2;
      const centerY = height / 2 + 10;
      
      const mapPoints = [];
      const cols = 3, rows = 3;
      const step = 45;

      for (let r = 0; r <= rows; r++) {
        const rowList = [];
        for (let c = 0; c <= cols; c++) {
          const isoX = (c - r) * step;
          const isoY = (c + r) * (step / 2);

          const phaseOffset = (c + r) * 0.4;
          const liftZ = Math.sin(unfoldPhase + phaseOffset) * 6 * (1.0 - Math.min(1.0, unfoldPhase * 0.01));

          rowList.push({
            x: centerX + isoX,
            y: centerY + isoY - liftZ
          });
        }
        mapPoints.push(rowList);
      }

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p00 = mapPoints[r][c];
          const p10 = mapPoints[r+1][c];
          const p11 = mapPoints[r+1][c+1];
          const p01 = mapPoints[r][c+1];

          const even = (r + c) % 2 === 0;
          ctx.fillStyle = even ? '#1a1a1a' : '#141414'; // Dark paper folds
          
          ctx.save();
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 2;

          ctx.beginPath();
          ctx.moveTo(p00.x, p00.y);
          ctx.lineTo(p10.x, p10.y);
          ctx.lineTo(p11.x, p11.y);
          ctx.lineTo(p01.x, p01.y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      const pinX = centerX;
      const pinY = centerY - 15 + pinBob;

      // Pin shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      ctx.ellipse(centerX, centerY + 10, 8, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pin shape
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 4;

      ctx.fillStyle = 'var(--color-terracotta)';
      ctx.beginPath();
      ctx.moveTo(pinX, pinY + 15);
      ctx.bezierCurveTo(pinX - 10, pinY + 5, pinX - 10, pinY - 10, pinX, pinY - 10);
      ctx.bezierCurveTo(pinX + 10, pinY - 10, pinX + 10, pinY + 5, pinX, pinY + 15);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pinX, pinY + 2, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      requestAnimationFrame(drawOrigamiMap);
    }
    drawOrigamiMap();
  }

  // ------------------------------------------------------------------------
  // PARALLAX ENGINE
  // ------------------------------------------------------------------------
  const parallaxElements = document.querySelectorAll('.floating-element');
  
  function applyParallax() {
    if (window.innerWidth < 768) {
      parallaxElements.forEach(el => {
        el.style.transform = 'translateY(0px)';
      });
      return;
    }

    const scrollY = window.scrollY;
    
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.1;
      const translation = scrollY * speed;
      el.style.transform = `translateY(${translation}px)`;
    });
  }

  window.addEventListener('scroll', applyParallax);
  window.addEventListener('resize', applyParallax);
  applyParallax();
});
