/* ==========================================================================
   CYBERFEST 2026 - INTERACTIVE SCRIPTING
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS (Animate on Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 120,
    });
  }

  // --- MOBILE MENU ---
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
      document.body.classList.toggle("menu-open"); // Prevent scrolling when open
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });
  }

  // --- NAVBAR SCROLL STATE ---
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    highlightNavLink();
  });

  // --- ACTIVE LINK ON SCROLL ---
  const sections = document.querySelectorAll("section[id]");
  function highlightNavLink() {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute("id");
      const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add("active");
        } else {
          navLink.classList.remove("active");
        }
      }
    });
  }

  // --- PARTICLES.JS SETUP ---
  if (typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
      "particles": {
        "number": {
          "value": 60,
          "density": { "enable": true, "value_area": 800 }
        },
        "color": {
          "value": ["#06b6d4", "#7c3aed", "#ec4899"]
        },
        "shape": {
          "type": "circle"
        },
        "opacity": {
          "value": 0.4,
          "random": true,
          "anim": {
            "enable": true,
            "speed": 1,
            "opacity_min": 0.1,
            "sync": false
          }
        },
        "size": {
          "value": 3,
          "random": true,
          "anim": {
            "enable": true,
            "speed": 2,
            "size_min": 0.1,
            "sync": false
          }
        },
        "line_linked": {
          "enable": true,
          "distance": 140,
          "color": "#7c3aed",
          "opacity": 0.2,
          "width": 1
        },
        "move": {
          "enable": true,
          "speed": 1.5,
          "direction": "none",
          "random": true,
          "straight": false,
          "out_mode": "out",
          "bounce": false
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": { "enable": true, "mode": "grab" },
          "onclick": { "enable": true, "mode": "push" },
          "resize": true
        },
        "modes": {
          "grab": {
            "distance": 140,
            "line_linked": { "opacity": 0.6 }
          },
          "push": { "particles_nb": 3 }
        }
      },
      "retina_detect": true
    });
  }

  // --- TYPED.JS CONFIGURATION ---
  if (typeof Typed !== 'undefined') {
    new Typed('.hero-typed-target', {
      strings: [
        'THE MUSIC EVENT OF THE FUTURE', 
        'THE ULTIMATE GAMING EXPO', 
        'THE NEXT GEN CYBERNETIC RAVE', 
        'A NEON TECH FESTIVAL'
      ],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '_'
    });
  }

  // --- COUNTDOWN TIMER ---
  const daysVal = document.getElementById("days");
  const hoursVal = document.getElementById("hours");
  const minutesVal = document.getElementById("minutes");
  const secondsVal = document.getElementById("seconds");

  // Setting the target date: CyberFest scheduled in 150 days from now
  const countdownDate = new Date();
  countdownDate.setDate(countdownDate.getDate() + 120); // 120 Days in the future
  countdownDate.setHours(18, 0, 0, 0); // 6:00 PM

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate.getTime() - now;

    if (distance < 0) {
      if (daysVal) daysVal.innerText = "00";
      if (hoursVal) hoursVal.innerText = "00";
      if (minutesVal) minutesVal.innerText = "00";
      if (secondsVal) secondsVal.innerText = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysVal) daysVal.innerText = days < 10 ? "0" + days : days;
    if (hoursVal) hoursVal.innerText = hours < 10 ? "0" + hours : hours;
    if (minutesVal) minutesVal.innerText = minutes < 10 ? "0" + minutes : minutes;
    if (secondsVal) secondsVal.innerText = seconds < 10 ? "0" + seconds : seconds;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // --- VANILLA TILT.JS INTERACTIVITY ---
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
      max: 12,
      speed: 300,
      glare: true,
      "max-glare": 0.15,
      scale: 1.02
    });
  }

  // --- GSAP STATS ANIMATION ---
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    const statNumbers = document.querySelectorAll(".stat-number");
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute("data-target"), 10);
      const suffix = stat.getAttribute("data-suffix") || "";

      gsap.fromTo(stat, 
        { innerText: 0 }, 
        {
          innerText: target,
          duration: 2.5,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: stat,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          onUpdate: function() {
            stat.innerText = Math.ceil(this.targets()[0].innerText).toLocaleString() + suffix;
          }
        }
      );
    });
  }

  // --- CYBERPUNK MUSIC PLAYER ---
  const playlist = [
    { name: "Neo Horizon (Intro)", artist: "Cyberwave Synth", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { name: "Neon Pulse", artist: "DJ Nova", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { name: "Grid Runner", artist: "FutureBeat", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" }
  ];

  let currentTrackIdx = 0;
  let isPlaying = false;
  
  const audio = new Audio();
  audio.src = playlist[currentTrackIdx].src;
  audio.volume = 0.5;

  const playerWidget = document.getElementById("music-player");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const trackTitle = document.getElementById("track-title");
  const trackArtist = document.getElementById("track-artist");
  const playerDisc = document.getElementById("player-disc");
  const minimizeBtn = document.getElementById("minimize-btn");
  const playerMinToggler = document.getElementById("player-min-toggler");

  // Load Track Meta
  function loadTrack(index) {
    audio.src = playlist[index].src;
    trackTitle.innerText = playlist[index].name;
    trackArtist.innerText = playlist[index].artist;
    currentTrackIdx = index;
  }

  loadTrack(currentTrackIdx);

  // Play / Pause Logic
  function togglePlay() {
    if (isPlaying) {
      audio.pause();
      playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
      playerDisc.classList.remove("playing");
      isPlaying = false;
    } else {
      audio.play().then(() => {
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        playerDisc.classList.add("playing");
        isPlaying = true;
      }).catch(e => {
        console.log("Audio play failed: ", e);
      });
    }
  }

  if (playPauseBtn) playPauseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePlay();
  });

  if (prevBtn) prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    let prevIndex = currentTrackIdx - 1;
    if (prevIndex < 0) prevIndex = playlist.length - 1;
    loadTrack(prevIndex);
    if (isPlaying) {
      audio.play();
      playerDisc.classList.add("playing");
    }
  });

  if (nextBtn) nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    let nextIndex = currentTrackIdx + 1;
    if (nextIndex >= playlist.length) nextIndex = 0;
    loadTrack(nextIndex);
    if (isPlaying) {
      audio.play();
      playerDisc.classList.add("playing");
    }
  });

  // Automatically go to next track when finished
  audio.addEventListener("ended", () => {
    let nextIndex = currentTrackIdx + 1;
    if (nextIndex >= playlist.length) nextIndex = 0;
    loadTrack(nextIndex);
    audio.play();
  });

  // Minimize / Expand Widget
  if (minimizeBtn) minimizeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    playerWidget.classList.add("minimized");
  });

  if (playerWidget) playerWidget.addEventListener("click", () => {
    if (playerWidget.classList.contains("minimized")) {
      playerWidget.classList.remove("minimized");
    }
  });

  if (playerMinToggler) playerMinToggler.addEventListener("click", (e) => {
    e.stopPropagation();
    playerWidget.classList.remove("minimized");
  });


  // --- CONTACT FORM SUBMISSION ---
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("form-name").value.trim();
      const email = document.getElementById("form-email").value.trim();
      const message = document.getElementById("form-message").value.trim();

      if (!name || !email || !message) {
        showStatus("ERROR: All data fields must be populated.", "error");
        return;
      }

      if (!validateEmail(email)) {
        showStatus("ERROR: Please provide a valid Net-Address.", "error");
        return;
      }

      // Simulated network request
      showStatus("UPLOADING PACKETS TO THE GRID...", "success");
      setTimeout(() => {
        showStatus("TRANSMISSION COMPLETED! We will reach out on your terminal soon.", "success");
        contactForm.reset();
      }, 2000);
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showStatus(msg, type) {
    if (!formStatus) return;
    formStatus.innerText = msg;
    formStatus.className = "form-alert"; // Reset classes
    
    if (type === "success") {
      formStatus.classList.add("success");
    } else {
      formStatus.classList.add("error");
    }

    formStatus.style.display = "block";
    setTimeout(() => {
      gsap.fromTo(formStatus, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    }, 10);
  }
});
