(function () {
  "use strict";

  // ===== Mobile Navigation Toggle =====
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
      var icon = navToggle.querySelector("i");
      if (navLinks.classList.contains("open")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  // Close mobile nav on link click
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      var icon = navToggle.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    });
  });

  // ===== Navbar Scroll Effect =====
  var navbar = document.getElementById("navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Update active nav link
    var sections = document.querySelectorAll("section[id]");
    var scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll(".nav-links a").forEach(function (a) {
          a.classList.remove("active");
        });
        var activeLink = document.querySelector('.nav-links a[href="#' + id + '"]');
        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  });

  // ===== Counter Animation =====
  function animateCounters() {
    var counters = document.querySelectorAll(".stat-value");
    counters.forEach(function (counter) {
      var target = parseInt(counter.getAttribute("data-target"), 10);
      var current = 0;
      var increment = target / 50;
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

  // Trigger counters when profile stats are in view
  var statsSection = document.querySelector(".profile-stats");
  if (statsSection) {
    var statsObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounters();
            statsObserver.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    statsObserver.observe(statsSection);
  }

  // ===== Skill Bar Animation =====
  function animateSkillBars() {
    var bars = document.querySelectorAll(".skill-bar-fill");
    bars.forEach(function (bar) {
      var width = bar.getAttribute("data-width");
      bar.style.width = width + "%";
    });
  }

  var skillsSection = document.getElementById("skills");
  if (skillsSection) {
    var skillsObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateSkillBars();
            skillsObserver.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    skillsObserver.observe(skillsSection);
  }

  // ===== Content Card Reveal Animation =====
  var cards = document.querySelectorAll(".content-card");

  var cardObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
  );

  cards.forEach(function (card) {
    cardObserver.observe(card);
  });

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (href === "#") return;
      e.preventDefault();
      var target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ===== Profile Stat Tooltips (touch support) =====
  document.querySelectorAll(".profile-stat").forEach(function (stat) {
    stat.addEventListener("mouseenter", function () {
      this.classList.add("hovered");
    });
    stat.addEventListener("mouseleave", function () {
      this.classList.remove("hovered");
    });
  });

  // ===== Certification Item Interaction =====
  document.querySelectorAll(".cert-item").forEach(function (item) {
    item.addEventListener("click", function () {
      this.classList.toggle("expanded");
    });
  });

  // ===== Experience List Toggle =====
  document.querySelectorAll(".exp-list").forEach(function (list) {
    var items = list.querySelectorAll("li");
    if (items.length > 4) {
      for (var i = 4; i < items.length; i++) {
        items[i].style.display = "none";
      }
      var showMore = document.createElement("button");
      showMore.className = "show-more-btn";
      showMore.textContent = "Show " + (items.length - 4) + " more items";
      showMore.style.cssText = "background:none;border:none;color:#0a66c2;font-size:14px;font-weight:600;cursor:pointer;padding:8px 0;margin-top:4px;";
      showMore.addEventListener("click", function () {
        var hidden = list.querySelectorAll('li[style*="display: none"]');
        if (hidden.length > 0) {
          for (var j = 0; j < items.length; j++) {
            items[j].style.display = "";
          }
          showMore.textContent = "Show less";
        } else {
          for (var k = 4; k < items.length; k++) {
            items[k].style.display = "none";
          }
          showMore.textContent = "Show " + (items.length - 4) + " more items";
        }
      });
      list.parentNode.insertBefore(showMore, list.nextSibling);
    }
  });
})();
