/*===============================================
  ANIMATIONS & 3D EFFECTS JS - Barber Shop Premium
  ===============================================*/

(function () {
  "use strict";

  // ===== PRELOADER =====
  window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      setTimeout(function () {
        preloader.classList.add("hidden");
        // Remove from DOM after transition
        setTimeout(function () {
          preloader.remove();
        }, 800);
      }, 2200);
    }
  });

  // ===== SCROLL REVEAL (IntersectionObserver) =====
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .section-heading-animated, .text-highlight, .stagger-enter"
    );

    if (!revealElements.length) return;

    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -80px 0px",
      threshold: 0.15,
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Don't unobserve — keep it for re-animating if needed
        }
      });
    }, observerOptions);

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ===== 3D TILT ON HOVER =====
  function init3DTilt() {
    const tiltElements = document.querySelectorAll(".services-thumb, .custom-block-bg-overlay-wrap, .review-card");

    tiltElements.forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var rect = el.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;

        var centerX = rect.width / 2;
        var centerY = rect.height / 2;

        var rotateX = ((y - centerY) / centerY) * -6;
        var rotateY = ((x - centerX) / centerX) * 6;

        el.style.transform =
          "perspective(1200px) rotateX(" +
          rotateX +
          "deg) rotateY(" +
          rotateY +
          "deg) translateY(-10px) scale(1.02)";
      });

      el.addEventListener("mouseleave", function () {
        el.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)";
      });
    });
  }

  // ===== PARTICLE BACKGROUND =====
  function initParticles() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function Particle() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.1;
      this.color = Math.random() > 0.5 ? "214, 163, 84" : "193, 40, 40";
    }

    Particle.prototype.update = function () {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    };

    Particle.prototype.draw = function () {
      ctx.fillStyle = "rgba(" + this.color + ", " + this.opacity + ")";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    };

    // Create particles
    var particleCount = Math.min(60, Math.floor(canvas.width * canvas.height / 25000));
    for (var i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function connectParticles() {
      for (var a = 0; a < particles.length; a++) {
        for (var b = a + 1; b < particles.length; b++) {
          var dx = particles[a].x - particles[b].x;
          var dy = particles[a].y - particles[b].y;
          var dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            var opacity = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = "rgba(214, 163, 84, " + opacity + ")";
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(function (p) {
        p.update();
        p.draw();
      });

      connectParticles();
      animationId = requestAnimationFrame(animate);
    }

    animate();
  }

  // ===== MAGNETIC BUTTON EFFECT =====
  function initMagneticButtons() {
    var buttons = document.querySelectorAll(".custom-btn");

    buttons.forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = "translate(" + x * 0.15 + "px, " + y * 0.15 + "px)";
      });

      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "translate(0, 0)";
      });
    });
  }

  // ===== SMOOTH SCROLL PROGRESS BAR =====
  function initScrollProgress() {
    var progressBar = document.getElementById("scroll-progress");
    if (!progressBar) return;

    window.addEventListener("scroll", function () {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var scrollPercent = (scrollTop / scrollHeight) * 100;
      progressBar.style.width = scrollPercent + "%";
    });
  }

  // ===== PARALLAX ON SCROLL =====
  function initParallax() {
    var heroSection = document.querySelector(".hero-section");
    var featuredSection = document.querySelector(".featured-section");

    window.addEventListener("scroll", function () {
      var scrollY = window.pageYOffset;

      if (heroSection) {
        heroSection.style.backgroundPositionY = -(scrollY * 0.3) + "px";
      }
      if (featuredSection) {
        var rect = featuredSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          featuredSection.style.backgroundPositionY = -(scrollY * 0.15) + "px";
        }
      }
    });
  }

  // ===== TYPED TEXT EFFECT (Hero subtitle) =====
  function initTypedText() {
    var typedEl = document.querySelector(".typed-text");
    if (!typedEl) return;

    var text = typedEl.getAttribute("data-text");
    if (!text) return;

    typedEl.textContent = "";
    var i = 0;

    function type() {
      if (i < text.length) {
        typedEl.textContent += text.charAt(i);
        i++;
        setTimeout(type, 50);
      }
    }

    // Start after preloader
    setTimeout(type, 2500);
  }

  // ===== NAV LINK ACTIVE STATE ON SCROLL =====
  function initActiveNav() {
    var sections = document.querySelectorAll("section[id]");
    var navLinks = document.querySelectorAll("#sidebarMenu .nav-link.click-scroll");

    window.addEventListener("scroll", function () {
      var scrollY = window.pageYOffset + 200;

      sections.forEach(function (section) {
        var sectionTop = section.offsetTop;
        var sectionHeight = section.offsetHeight;
        var sectionId = section.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + sectionId) {
              link.classList.add("active");
            }
          });
        }
      });
    });
  }

  // ===== COUNTER ANIMATION =====
  function initCounters() {
    var counters = document.querySelectorAll(".counter-number");
    if (!counters.length) return;

    var observerOptions = {
      threshold: 0.5,
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var target = parseInt(entry.target.getAttribute("data-target"), 10);
          var current = 0;
          var increment = Math.ceil(target / 60);

          var timer = setInterval(function () {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            entry.target.textContent = current + "+";
          }, 30);

          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  // ===== CURSOR GLOW EFFECT =====
  function initCursorGlow() {
    var glow = document.getElementById("cursor-glow");
    if (!glow) return;

    document.addEventListener("mousemove", function (e) {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }

  // ===== REVIEW CARD RIPPLE ON CLICK =====
  function initReviewRipple() {
    var cards = document.querySelectorAll(".review-card, .rv-card");

    cards.forEach(function (card) {
      card.addEventListener("click", function (e) {
        var rect = card.getBoundingClientRect();
        var ripple = document.createElement("span");
        ripple.classList.add("review-ripple");
        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";
        card.appendChild(ripple);

        setTimeout(function () {
          ripple.remove();
        }, 700);
      });
    });
  }

  // ===== HERO SECTION MOUSE PARALLAX =====
  function initHeroMouseParallax() {
    var hero = document.querySelector(".hero-section");
    if (!hero) return;

    var heroTitle = hero.querySelector(".hero-title-animate");
    var heroSubtitle = hero.querySelector(".hero-subtitle-animate");
    var heroBtns = hero.querySelectorAll(".hero-btn-animate");
    var floatBadges = hero.querySelectorAll(".float-badge");

    hero.addEventListener("mousemove", function (e) {
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 to 0.5
      var y = (e.clientY - rect.top) / rect.height - 0.5;

      if (heroTitle) {
        heroTitle.style.transform = "translate3d(" + (x * 12) + "px, " + (y * 8) + "px, 0)";
      }
      if (heroSubtitle) {
        heroSubtitle.style.transform = "translate3d(" + (x * 8) + "px, " + (y * 5) + "px, 0)";
      }
      heroBtns.forEach(function (btn) {
        btn.style.transform = "translate3d(" + (x * 5) + "px, " + (y * 3) + "px, 0)";
      });
      floatBadges.forEach(function (badge, i) {
        var depth = (i + 1) * 6;
        badge.style.transform = "translate3d(" + (x * depth) + "px, " + (y * depth * 0.6) + "px, " + (i * 10) + "px)";
      });
    });

    hero.addEventListener("mouseleave", function () {
      if (heroTitle) heroTitle.style.transform = "";
      if (heroSubtitle) heroSubtitle.style.transform = "";
      heroBtns.forEach(function (btn) { btn.style.transform = ""; });
      floatBadges.forEach(function (badge) { badge.style.transform = ""; });
    });
  }

  // ===== INTERACTIVE REVIEW FORM =====
  function initReviewForm() {
    var form = document.getElementById("rv-submit-form");
    if (!form) return;

    var stars = document.querySelectorAll(".rv-star-pick");
    var ratingInput = document.getElementById("rv-rating");
    var ratingLabel = document.getElementById("rv-rating-label");
    var textInput = document.getElementById("rv-text");
    var charCount = document.getElementById("rv-char-count");
    var successState = document.getElementById("rv-success-state");
    var formCard = document.getElementById("rv-form-card");
    var anotherBtn = document.getElementById("rv-another-btn");

    var ratingTextMap = {
      1: "1 Star - Poor",
      2: "2 Stars - Fair",
      3: "3 Stars - Good",
      4: "4 Stars - Very Good",
      5: "5 Stars - Excellent!"
    };

    // Star Picker Interactions
    stars.forEach(function (star) {
      star.addEventListener("mouseover", function () {
        var val = parseInt(this.getAttribute("data-val"), 10);
        stars.forEach(function (s, idx) {
          if (idx < val) {
            s.classList.add("hover");
          } else {
            s.classList.remove("hover");
          }
        });
      });

      star.addEventListener("mouseout", function () {
        stars.forEach(function (s) {
          s.classList.remove("hover");
        });
      });

      star.addEventListener("click", function () {
        var val = parseInt(this.getAttribute("data-val"), 10);
        ratingInput.value = val;
        ratingLabel.textContent = ratingTextMap[val];
        ratingLabel.style.color = "#d6a354";
        
        stars.forEach(function (s, idx) {
          if (idx < val) {
            s.classList.add("active");
            s.classList.replace("bi-star", "bi-star-fill");
          } else {
            s.classList.remove("active");
            s.classList.replace("bi-star-fill", "bi-star");
          }
        });
        document.getElementById("rv-rating-err").textContent = "";
      });
    });

    // Live Char Counter
    if (textInput && charCount) {
      textInput.addEventListener("input", function () {
        var len = this.value.length;
        charCount.textContent = len + " / 500";
        if (len >= 10) {
          document.getElementById("rv-text-err").textContent = "";
        }
      });
    }

    // Form Fields Real-time Clear Error
    var nameInput = document.getElementById("rv-name");
    if (nameInput) {
      nameInput.addEventListener("input", function () {
        if (this.value.trim() !== "") {
          document.getElementById("rv-name-err").textContent = "";
        }
      });
    }
    var serviceInput = document.getElementById("rv-service");
    if (serviceInput) {
      serviceInput.addEventListener("change", function () {
        if (this.value !== "") {
          document.getElementById("rv-service-err").textContent = "";
        }
      });
    }

    // Form Submission (AJAX)
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = (nameInput ? nameInput.value : "").trim();
      var service = (serviceInput ? serviceInput.value : "");
      var rating = parseInt(ratingInput.value, 10);
      var text = (textInput ? textInput.value : "").trim();
      var hasErrors = false;

      // Validation
      if (!name) {
        document.getElementById("rv-name-err").textContent = "Please enter your name.";
        hasErrors = true;
      }
      if (!service) {
        document.getElementById("rv-service-err").textContent = "Please select a service.";
        hasErrors = true;
      }
      if (rating === 0) {
        document.getElementById("rv-rating-err").textContent = "Please select a rating.";
        hasErrors = true;
      }
      if (!text || text.length < 10) {
        document.getElementById("rv-text-err").textContent = "Please write at least 10 characters.";
        hasErrors = true;
      }

      if (hasErrors) return;

      // Submission UI State
      var btn = document.getElementById("rv-submit-btn");
      var btnText = document.getElementById("rv-btn-text");
      var btnLoader = document.getElementById("rv-btn-loader");

      btn.disabled = true;
      btnText.style.display = "none";
      btnLoader.style.display = "inline-block";

      // CSRF Token
      var csrfToken = form.querySelector('[name=csrfmiddlewaretoken]').value;

      fetch("/submit-review/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken
        },
        body: JSON.stringify({
          name: name,
          service: service,
          rating: rating,
          review_text: text
        })
      })
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        if (data.success) {
          // Live prepend review card
          var list = document.getElementById("rv-cards-list");
          var emptyState = document.querySelector(".rv-empty");
          if (emptyState) {
            emptyState.style.display = "none";
          }

          var card = document.createElement("div");
          card.className = "rv-card stagger-enter active"; // Make it active immediately
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          card.style.transition = "all 0.6s ease";

          var starsHtml = "";
          for (var i = 1; i <= 5; i++) {
            if (i <= data.review.rating) {
              starsHtml += '<i class="bi-star-fill"></i>';
            } else {
              starsHtml += '<i class="bi-star"></i>';
            }
          }

          card.innerHTML = 
            '<div class="rv-card-top">' +
              '<div class="rv-avatar">' + data.review.avatar_letter + '</div>' +
              '<div class="rv-meta">' +
                '<span class="rv-name">' + data.review.name + '</span>' +
                '<span class="rv-service-tag">' + data.review.service + '</span>' +
              '</div>' +
              '<div class="rv-stars ms-auto">' + starsHtml + '</div>' +
            '</div>' +
            '<p class="rv-text">&#8220;' + data.review.review_text + '&#8221;</p>' +
            '<span class="rv-date">' + data.review.created_at + '</span>';

          if (list) {
            list.insertBefore(card, list.firstChild);
            // Dynamic animation triggers
            setTimeout(function () {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, 50);

            // Re-bind ripple click
            var newCard = list.firstChild;
            newCard.addEventListener("click", function (e) {
              var rect = newCard.getBoundingClientRect();
              var ripple = document.createElement("span");
              ripple.classList.add("review-ripple");
              ripple.style.left = (e.clientX - rect.left) + "px";
              ripple.style.top = (e.clientY - rect.top) + "px";
              newCard.appendChild(ripple);
              setTimeout(function () { ripple.remove(); }, 700);
            });
          }

          // Show Success state
          form.style.display = "none";
          successState.style.display = "block";

          // Update Average metrics dynamically
          var scoreEl = document.querySelector(".rv-avg-score");
          var labelEl = document.querySelector(".rv-avg-label");
          if (scoreEl && labelEl) {
            var currentCount = parseInt(labelEl.textContent, 10) || 0;
            var newCount = currentCount + 1;
            var currentScore = parseFloat(scoreEl.textContent) || 5.0;
            var newScore = ((currentScore * currentCount) + rating) / newCount;
            scoreEl.textContent = newScore.toFixed(1);
            labelEl.textContent = newCount + " review" + (newCount !== 1 ? "s" : "");
          }

        } else {
          // Display validation errors returned from server
          if (data.errors) {
            for (var key in data.errors) {
              var errEl = document.getElementById("rv-" + key + "-err");
              if (errEl) errEl.textContent = data.errors[key];
            }
          }
        }
      })
      .catch(function (err) {
        console.error("Submit review error:", err);
      })
      .finally(function () {
        btn.disabled = false;
        btnText.style.display = "inline-block";
        btnLoader.style.display = "none";
      });
    });

    // Write Another review action
    if (anotherBtn) {
      anotherBtn.addEventListener("click", function () {
        form.reset();
        ratingInput.value = "0";
        ratingLabel.textContent = "Tap a star to rate";
        ratingLabel.style.color = "rgba(255, 255, 255, 0.4)";
        stars.forEach(function (s) {
          s.classList.remove("active");
          s.classList.replace("bi-star-fill", "bi-star");
        });
        if (charCount) charCount.textContent = "0 / 500";
        
        successState.style.display = "none";
        form.style.display = "block";
      });
    }
  }

  // ===== INITIALIZE ALL =====
  document.addEventListener("DOMContentLoaded", function () {
    initScrollReveal();
    init3DTilt();
    initParticles();
    initMagneticButtons();
    initScrollProgress();
    initParallax();
    initTypedText();
    initActiveNav();
    initCounters();
    initCursorGlow();
    initReviewRipple();
    initHeroMouseParallax();
    initReviewForm();
  });
})();

