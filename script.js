// Preloader
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 2200);
});

// Custom Cursor
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px';
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-menu-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Scroll Reveal
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .text-reveal');
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Counter Animation
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = +counter.dataset.count;
    if (counter.dataset.animated) return;
    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      counter.dataset.animated = 'true';
      let current = 0;
      const step = target / 60;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        counter.textContent = Math.floor(current);
      }, 25);
    }
  });
}
window.addEventListener('scroll', animateCounters);

// Video Toggle
function toggleVideo() {
  const video = document.getElementById('showcaseVideo');
  const overlay = video.nextElementSibling;
  const wrap = overlay.nextElementSibling;
  if (video.paused) {
    video.play(); overlay.style.opacity = '0'; wrap.style.opacity = '0';
  } else {
    video.pause(); overlay.style.opacity = '1'; wrap.style.opacity = '1';
  }
}

function toggleStudentVideo() {
  const video = document.getElementById('studentVideo');
  const overlay = video.nextElementSibling;
  const wrap = overlay.nextElementSibling;
  if (video.paused) {
    video.play(); overlay.style.opacity = '0'; wrap.style.opacity = '0';
  } else {
    video.pause(); overlay.style.opacity = '1'; wrap.style.opacity = '1';
  }
}

// Lightbox
function openLightbox(el) {
  const img = el.querySelector('img');
  if (img) {
    document.getElementById('lightboxImg').src = img.src;
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Parallax on hero
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  if (hero) {
    const scroll = window.scrollY;
    hero.style.transform = `translateY(${scroll * 0.3}px)`;
    hero.style.opacity = 1 - scroll / 700;
  }
});

// Horizontal Auto-Scroll & Drag to Scroll
const hscrollTrack = document.querySelector('.hscroll-track');
if (hscrollTrack) {
  let isDown = false;
  let startX;
  let scrollLeft;
  let autoScrollId;
  let autoScrollSpeed = 1;
  let isHovered = false;

  function startAutoScroll() {
    if (!isHovered && !isDown) {
      hscrollTrack.scrollLeft += autoScrollSpeed;
      if (hscrollTrack.scrollLeft >= hscrollTrack.scrollWidth / 2) {
        hscrollTrack.scrollLeft = 0;
      }
    }
    autoScrollId = requestAnimationFrame(startAutoScroll);
  }
  
  // Start infinite scroll
  autoScrollId = requestAnimationFrame(startAutoScroll);

  hscrollTrack.addEventListener('mouseenter', () => isHovered = true);
  hscrollTrack.addEventListener('mouseleave', () => {
    isHovered = false;
    isDown = false; 
  });

  hscrollTrack.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - hscrollTrack.offsetLeft;
    scrollLeft = hscrollTrack.scrollLeft;
  });

  hscrollTrack.addEventListener('mouseup', () => {
    isDown = false;
  });

  hscrollTrack.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - hscrollTrack.offsetLeft;
    const walk = (x - startX) * 2;
    hscrollTrack.scrollLeft = scrollLeft - walk;
  });
}

// Premium Particle Background
const canvas = document.createElement('canvas');
canvas.id = 'bgCanvas';
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100vw';
canvas.style.height = '100vh';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';
document.body.prepend(canvas);

const ctx = canvas.getContext('2d');
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = {
    x: null,
    y: null,
    radius: 150
}

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = 'rgba(197, 160, 68, 0.8)';
        ctx.fill();
    }
    update() {
        if (this.x > canvas.width || this.x < 0 ) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }
        this.x += this.directionX * 0.3;
        this.y += this.directionY * 0.3;
        this.draw();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 12000;
    if (numberOfParticles > 100) numberOfParticles = 100; // Performance limit
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 0.5;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 2) - 1;
        let directionY = (Math.random() * 2) - 1;
        let color = '#c5a044';
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = (dx * dx) + (dy * dy);
            
            if (distance < 15000) {
                opacityValue = 1 - (distance/15000);
                ctx.strokeStyle = 'rgba(197, 160, 68,' + (opacityValue * 0.25) + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
        
        if(mouse.x != null && mouse.y != null) {
            let mdx = particlesArray[a].x - mouse.x;
            let mdy = particlesArray[a].y - mouse.y;
            let mDistance = (mdx * mdx) + (mdy * mdy);
            if(mDistance < 25000) {
                let mOpacity = 1 - (mDistance/25000);
                ctx.strokeStyle = 'rgba(197, 160, 68,' + (mOpacity * 0.5) + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0,0,innerWidth, innerHeight);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connectParticles();
}

window.addEventListener('resize', function() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    initParticles();
});

window.addEventListener('mouseout', function() {
    mouse.x = undefined;
    mouse.y = undefined;
});

initParticles();
animateParticles();
