new FinisherHeader({
  "count": 100,
  "size": {
    "min": 1,
    "max": 28,
    "pulse": 0
  },
  "speed": {
    "x": {
      "min": 0,
      "max": 0.4
    },
    "y": {
      "min": 0,
      "max": 0.1
    }
  },
  "colors": {
    "background": "#070c15",
    "particles": [
      "#ffffff",
      "#87ddfe",
      "#acaaff",
      "#1bffc2",
      "#f88aff"
    ]
  },
  "blending": "screen",
  "opacity": {
    "center": 0,
    "edge": 0.4
  },
  "skew": -2,
  "shapes": [
    "c",
    "s",
    "t"
  ]
});


const typingElement = document.getElementById("typing");

const words = [
  { text: "Projonmo", color: "#00fff2" }, 
  { text: "Projonmo", color: "#00ff85" },
  { text: "Projonmo", color: "#9d4bff" }
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  let current = words[wordIndex];
  typingElement.style.color = current.color;

  if (!isDeleting) {
    typingElement.textContent = current.text.substring(0, charIndex++);
    if (charIndex > current.text.length) {
      isDeleting = true;
      setTimeout(typeEffect, 700);
      return;
    }
  } else {
    typingElement.textContent = current.text.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 70 : 120);
}

typeEffect();

// ===== Animated Tech Stats Counter =====
const counters = document.querySelectorAll(".counter");
let started = false;

function startCount() {
  if (!started && window.scrollY + window.innerHeight > document.querySelector(".tech-stats").offsetTop + 100) {
    counters.forEach(counter => {
      let target = +counter.getAttribute("data-value");
      let count = 0;
      let speed = 40;

      let update = setInterval(() => {
        if (count < target) {
          count++;
          counter.textContent = count;
        } else {
          clearInterval(update);
        }
      }, speed);
    });
    started = true;
  }
}

startCount()

const cursor = document.createElement("div");
cursor.classList.add("custom-cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

document.querySelectorAll(".tilt").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});

// Reveal Achievements on Scroll
const achievements = document.querySelectorAll('.reveal-ach');

function revealAchievements() {
  achievements.forEach(ach => {
    const pos = ach.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      ach.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealAchievements);


const contactElements = document.querySelectorAll('.contact-info, .contact-form');

function revealContact() {
  contactElements.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", revealContact);

const revealItems = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealItems.forEach(item => {
        let rect = item.getBoundingClientRect().top;
        let point = window.innerHeight - 100;

        if (rect < point) {
            item.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

/* REVEAL ON SCROLL */
const revealElements = document.querySelectorAll(".reveal");

/* REVEAL ANIMATION */
const revealDivs = document.querySelectorAll(".reveal");

function revealScroll() {
  revealDivs.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealScroll);
revealScroll();


// ===== MOBILE NAVBAR TOGGLE =====
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// Auto close menu when a nav link is clicked (mobile only)
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});
