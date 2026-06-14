/**
 * AetherNet ISP - Main Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initNetworkBackground();
  initMobileMenu();
  initHeroSpeedometer();
  initSpeedPlanner();
  initAvailabilityChecker();
  initDiagnosticMonitor();
  initTestimonialSlider();
  initFaqAccordion();
  initNewsletterForm();
});

/* ==========================================================================
   1. Interactive Canvas Network Background
   ========================================================================== */
function initNetworkBackground() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let particleCount = 60;
  let connectionDistance = 120;
  
  // Adjust particle count for smaller screens
  if (window.innerWidth < 768) {
    particleCount = 25;
    connectionDistance = 90;
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.5 ? 'rgba(6, 182, 212, 0.4)' : 'rgba(168, 85, 247, 0.3)';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce boundaries
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  // Populate particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. Mobile Menu Navigation
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  function toggleMenu() {
    toggleBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================================================
   3. Hero Speedometer Dial Animation
   ========================================================================== */
function initHeroSpeedometer() {
  const progressCircle = document.getElementById('hero-speed-progress');
  const speedNum = document.getElementById('hero-speed-num');
  
  if (!progressCircle || !speedNum) return;

  // Max value: 500 (Mbps) represents 100% of speedometer
  const maxDialSpeed = 500;
  const targetSpeed = 200; // default landing speed
  
  // SVG Stroke details (dasharray = 2 * PI * r)
  // r = 80, Circumference = 502.6
  // But our speedometer is a 3/4 circle (from -135deg to +135deg)
  // Max active circumference length we want is 75% of 502.6 = 377
  const maxCircumference = 502;
  const maxPercentageCircumference = 377; // 3/4 of circle

  function animateSpeedometer(value) {
    let current = 0;
    const duration = 1200; // ms
    const startTime = performance.now();
    
    // Calculate stroke offset
    const percentage = value / maxDialSpeed;
    const activeLength = percentage * maxPercentageCircumference;
    const strokeOffset = maxCircumference - activeLength;

    progressCircle.style.strokeDashoffset = strokeOffset;

    function updateCounter(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function out-quad
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * value);
      
      speedNum.textContent = currentVal;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        speedNum.textContent = value;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  // Run initial animation after a small delay
  setTimeout(() => {
    animateSpeedometer(targetSpeed);
  }, 400);
}

/* ==========================================================================
   4. Interactive Speed Planner Slider
   ========================================================================== */
const PLAN_DATA = {
  1: {
    speed: "50 Mbps",
    speedVal: 50,
    price: "29",
    activities: [
      "HD Streaming (1-2 devices)",
      "Standard Smart Home",
      "Video Conferencing",
      "Upload speeds up to 50 Mbps"
    ],
    features: [
      "Wi-Fi 6 Gateway Router",
      "Unlimited Broadband Data",
      "No Contract Commitments",
      "Self-Install Kit Option",
      "Symmetrical Speed Profile",
      "Standard Tech Install"
    ]
  },
  2: {
    speed: "100 Mbps",
    speedVal: 100,
    price: "39",
    activities: [
      "HD Streaming (2-3 devices)",
      "Smart Home Devices",
      "Seamless Video Calling / Zoom",
      "Upload speeds up to 100 Mbps"
    ],
    features: [
      "Wi-Fi 6 Gateway Router",
      "Unlimited Broadband Data",
      "No Contract Commitments",
      "Free Professional Install",
      "Symmetrical Speed Profile",
      "24/7 Phone Support"
    ]
  },
  3: {
    speed: "200 Mbps",
    speedVal: 200,
    price: "49",
    activities: [
      "4K UHD Streaming",
      "Multiplayer Online Gaming",
      "Fast Large File Transfers",
      "Upload speeds up to 200 Mbps"
    ],
    features: [
      "Wi-Fi 6E Premium Router",
      "Unlimited Broadband Data",
      "No Contract Commitments",
      "Free Professional Install",
      "Symmetrical Speed Profile",
      "Priority Support Routing",
      "Free Smart WiFi Extender"
    ]
  },
  4: {
    speed: "300 Mbps",
    speedVal: 300,
    price: "59",
    activities: [
      "4K UHD Streaming (Multiple Devices)",
      "Pro Gaming & Discord Stream",
      "Rapid Cloud Backups",
      "Upload speeds up to 300 Mbps"
    ],
    features: [
      "Wi-Fi 7 Next-Gen Router",
      "Unlimited Broadband Data",
      "No Contract Commitments",
      "Free Expert Setup & Tuning",
      "Symmetrical Speed Profile",
      "24/7 Dedicated Call Line",
      "2x Smart WiFi Extenders"
    ]
  },
  5: {
    speed: "500 Mbps",
    speedVal: 500,
    price: "69",
    activities: [
      "8K UHD Streaming / Pro Creators",
      "Instantly Transfer 10GB+ Files",
      "Smooth VR & Concurrent Gaming",
      "Upload speeds up to 500 Mbps"
    ],
    features: [
      "Wi-Fi 7 Enterprise Router",
      "Unlimited Broadband Data",
      "No Contract Commitments",
      "VIP Premium Installation",
      "Symmetrical Speed Profile",
      "Dedicated Technical Account Mgr",
      "10 Gbps Wired Port Options"
    ]
  }
};

function initSpeedPlanner() {
  const slider = document.getElementById('speed-slider');
  const speedBadge = document.getElementById('slider-speed-badge');
  const priceDisplay = document.getElementById('slider-price');
  const featuresList = document.getElementById('slider-features-list');
  const ctaBtn = document.getElementById('slider-cta-btn');
  const ticks = document.querySelectorAll('.slider-ticks span');

  const heroSpeedProgress = document.getElementById('hero-speed-progress');
  const heroSpeedNum = document.getElementById('hero-speed-num');

  if (!slider || !speedBadge || !priceDisplay || !featuresList) return;

  function updatePlanner(tier) {
    const data = PLAN_DATA[tier];
    if (!data) return;

    // Update Text/Badges
    speedBadge.textContent = data.speed;
    priceDisplay.textContent = data.price;
    ctaBtn.textContent = `Order ${data.speed} Now`;

    // Highlight active tick marks
    ticks.forEach(tick => {
      if (tick.dataset.val === tier) {
        tick.classList.add('active');
      } else {
        tick.classList.remove('active');
      }
    });

    // Populate dynamic feature list
    featuresList.innerHTML = '';
    data.features.forEach(feat => {
      const li = document.createElement('li');
      li.innerHTML = `
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${feat}</span>
      `;
      featuresList.appendChild(li);
    });

    // Mirror updates in the hero speedometer dial (cross-interaction!)
    if (heroSpeedProgress && heroSpeedNum) {
      const maxCircumference = 502;
      const maxPercentageCircumference = 377;
      const percentage = data.speedVal / 500;
      const activeLength = percentage * maxPercentageCircumference;
      heroSpeedProgress.style.strokeDashoffset = maxCircumference - activeLength;
      
      // Fast counter update
      heroSpeedNum.textContent = data.speedVal;

      // Update hero activities list dynamically to showcase flexibility
      const activitiesList = document.getElementById('hero-activities-list');
      if (activitiesList) {
        activitiesList.innerHTML = '';
        data.activities.forEach(act => {
          const item = document.createElement('li');
          item.textContent = act;
          activitiesList.appendChild(item);
        });
      }
    }
  }

  // Slider Input Listener
  slider.addEventListener('input', (e) => {
    updatePlanner(e.target.value);
  });

  // Ticks click listener
  ticks.forEach(tick => {
    tick.addEventListener('click', () => {
      const val = tick.dataset.val;
      slider.value = val;
      updatePlanner(val);
    });
  });

  // Initial populate (Tier 3 = 1 Gbps)
  updatePlanner(slider.value);
}

/* ==========================================================================
   5. Availability Checker Simulation
   ========================================================================== */
function initAvailabilityChecker() {
  const form = document.getElementById('checker-form');
  const resultsContainer = document.getElementById('checker-results');
  const loadingSequence = document.getElementById('checker-loading');
  const successResult = document.getElementById('checker-success');
  const partialResult = document.getElementById('checker-partial');
  
  const successAddrText = document.getElementById('success-address-text');
  const partialAddrText = document.getElementById('partial-address-text');

  if (!form || !resultsContainer) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const street = document.getElementById('checker-address').value.trim();
    const city = document.getElementById('checker-city').value.trim();
    const zip = document.getElementById('checker-zip').value.trim();
    const fullAddress = `${street}, ${city}, CA ${zip}`;

    // Reset views
    resultsContainer.style.display = 'block';
    loadingSequence.style.display = 'flex';
    successResult.style.display = 'none';
    partialResult.style.display = 'none';

    const steps = [
      document.getElementById('step-1'),
      document.getElementById('step-2'),
      document.getElementById('step-3')
    ];

    steps.forEach(s => {
      s.className = 'step';
    });

    // Step 1 Active
    steps[0].classList.add('active');

    // Simulate Step 1 finish
    setTimeout(() => {
      steps[0].classList.remove('active');
      steps[0].classList.add('complete');
      steps[1].classList.add('active');
    }, 700);

    // Simulate Step 2 finish
    setTimeout(() => {
      steps[1].classList.remove('active');
      steps[1].classList.add('complete');
      steps[2].classList.add('active');
    }, 1400);

    // Final finish and reveal results
    setTimeout(() => {
      steps[2].classList.remove('active');
      steps[2].classList.add('complete');
      
      loadingSequence.style.display = 'none';

      // Simple logic check for demo:
      // Zip codes containing '8' or starting with '95' represent area expansions
      if (zip.includes('8') || zip.startsWith('95')) {
        partialAddrText.textContent = fullAddress;
        partialResult.style.display = 'block';
      } else {
        successAddrText.textContent = fullAddress;
        successResult.style.display = 'block';
      }
    }, 2200);
  });
}

/* ==========================================================================
   6. Live System Status Diagnostics
   ========================================================================== */
function initDiagnosticMonitor() {
  const pingVal = document.getElementById('ping-val');
  const jitterVal = document.getElementById('jitter-val');
  const capacityVal = document.getElementById('capacity-val');
  const networkWave = document.getElementById('network-wave');

  if (!pingVal || !jitterVal || !capacityVal) return;

  // Simulate metric changes periodically
  setInterval(() => {
    // Ping variation: 3-5 ms
    const newPing = (Math.random() * 2 + 3).toFixed(0);
    pingVal.textContent = `${newPing} ms`;

    // Jitter variation: 0.1 - 0.4 ms
    const newJitter = (Math.random() * 0.3 + 0.1).toFixed(1);
    jitterVal.textContent = `${newJitter} ms`;

    // Capacity: 65% - 73%
    const newCapacity = (Math.random() * 8 + 65).toFixed(1);
    capacityVal.textContent = `${newCapacity}%`;

    // Animate SVG path dynamically
    animateWave();
  }, 2500);

  let waveOffset = 0;
  function animateWave() {
    if (!networkWave) return;
    waveOffset += 15;
    
    // Create new points for Q-curves
    const y1 = 40 + Math.sin(waveOffset * 0.1) * 8;
    const y2 = 40 - Math.cos(waveOffset * 0.1) * 8;
    const y3 = 40 + Math.cos(waveOffset * 0.1) * 5;
    
    const d = `M0,40 Q30,${y1} 60,40 T120,40 T180,${y2} T240,40 T300,${y3}`;
    networkWave.setAttribute('d', d);
  }
}

/* ==========================================================================
   7. Testimonial Slider
   ========================================================================== */
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    
    const targetDot = document.querySelector(`.slider-dots .dot[data-index="${currentSlide}"]`);
    if (targetDot) targetDot.classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Event Listeners
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetInterval();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetInterval();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      showSlide(index);
      resetInterval();
    });
  });

  // Auto Rotation
  function startInterval() {
    slideInterval = setInterval(nextSlide, 6000);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
  }

  startInterval();
}

/* ==========================================================================
   8. FAQ Accordion Panels
   ========================================================================== */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const faqItem = trigger.parentElement;
      const content = faqItem.querySelector('.faq-content');
      const isActive = faqItem.classList.contains('active');

      // Close all other accordions
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-content').style.maxHeight = null;
        item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        faqItem.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   9. Newsletter Form Submission Handling
   ========================================================================== */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const feedback = document.getElementById('newsletter-feedback');

  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    
    // Show loading simulator
    feedback.style.display = 'block';
    feedback.className = 'form-feedback';
    feedback.textContent = 'Registering address email...';

    setTimeout(() => {
      feedback.className = 'form-feedback success';
      feedback.textContent = `Success! Promos locked in for: ${email}. We will notify you when new speeds deploy in your sector.`;
      form.reset();
    }, 1000);
  });
}
