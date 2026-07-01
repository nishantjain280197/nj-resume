/* ========================================
   AI-Themed Portfolio — Main Script
   ======================================== */

(function () {
  "use strict";

  // --- Particle Network Background ---
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let mouse = { x: null, y: null, radius: 120 };
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;

      if (mouse.x !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= dx * force * 0.02;
          this.y -= dy * force * 0.02;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(108, 99, 255, " + this.opacity + ")";
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    var count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
    for (var i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    for (var i = 0; i < particles.length; i++) {
      for (var j = i + 1; j < particles.length; j++) {
        var dx = particles[i].x - particles[j].x;
        var dy = particles[i].y - particles[j].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          var opacity = (1 - dist / 150) * 0.15;
          ctx.beginPath();
          ctx.strokeStyle = "rgba(108, 99, 255, " + opacity + ")";
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      p.update();
      p.draw();
    });
    connectParticles();
    animationId = requestAnimationFrame(animateParticles);
  }

  window.addEventListener("resize", function () {
    resizeCanvas();
    initParticles();
  });

  window.addEventListener("mousemove", function (e) {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener("mouseout", function () {
    mouse.x = null;
    mouse.y = null;
  });

  resizeCanvas();
  initParticles();
  animateParticles();

  // --- Typewriter Effect ---
  var phrases = [
    "Cloud & DevOps Engineer",
    "AWS Certified Professional",
    "Infrastructure as Code Specialist",
    "AI & GenAI Enthusiast",
    "Kubernetes Administrator",
    "Automation Architect",
  ];
  var phraseIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typewriterEl = document.getElementById("typewriter");

  function typeEffect() {
    var current = phrases[phraseIndex];
    if (isDeleting) {
      typewriterEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    var speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 500;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();

  // --- Navbar Scroll Effect ---
  var navbar = document.getElementById("navbar");
  var sections = document.querySelectorAll(".section, #hero");
  var navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Active link highlight
    var scrollPos = window.scrollY + 200;
    sections.forEach(function (section) {
      if (
        scrollPos >= section.offsetTop &&
        scrollPos < section.offsetTop + section.offsetHeight
      ) {
        var id = section.getAttribute("id");
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // --- Mobile Nav Toggle ---
  var navToggle = document.querySelector(".nav-toggle");
  var navLinksContainer = document.querySelector(".nav-links");

  navToggle.addEventListener("click", function () {
    navToggle.classList.toggle("active");
    navLinksContainer.classList.toggle("open");
  });

  navLinksContainer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navToggle.classList.remove("active");
      navLinksContainer.classList.remove("open");
    });
  });

  // --- Counter Animation ---
  function animateCounters() {
    var counters = document.querySelectorAll(".stat-number");
    counters.forEach(function (counter) {
      var target = parseInt(counter.getAttribute("data-target"), 10);
      var current = 0;
      var increment = target / 60;
      var timer = setInterval(function () {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.ceil(current);
        }
      }, 30);
    });
  }

  // --- Scroll Reveal ---
  function setupReveal() {
    var cards = document.querySelectorAll(
      ".glass-card, .timeline-item, .section-header"
    );
    cards.forEach(function (el) {
      el.classList.add("reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    cards.forEach(function (el) {
      observer.observe(el);
    });
  }

  // --- Counter trigger on hero visible ---
  var heroObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounters();
          heroObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );
  heroObserver.observe(document.getElementById("hero"));

  setupReveal();

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
