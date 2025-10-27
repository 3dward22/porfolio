document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ DOM fully loaded");

  // ✅ Fade-in animation on scroll
  const sections = document.querySelectorAll("section");
  const revealOptions = { threshold: 0.1 };

  const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, revealOptions);

  sections.forEach((sec) => {
    sec.classList.add("hidden-section");
    revealOnScroll.observe(sec);
  });

  // ✅ Highlight active nav link on scroll
  const navLinks = document.querySelectorAll(".navbar a");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 80;
      if (scrollY >= sectionTop) current = section.getAttribute("id");
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  // ✅ Scroll-to-top button logic
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    scrollTopBtn.style.display = window.scrollY > 200 ? "block" : "none";
  });
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ✅ Music Play / Pause Toggle
  const musicBtn = document.getElementById("musicBtn");
  const musicPlayer = document.getElementById("musicPlayer");

  musicBtn.addEventListener("click", () => {
    if (musicPlayer.paused) {
      musicPlayer.play()
        .then(() => (musicBtn.textContent = "⏸ Stop Music"))
        .catch(error => console.error("Playback failed: ", error));
    } else {
      musicPlayer.pause();
      musicPlayer.currentTime = 0;
      musicBtn.textContent = "▶ Play Music";
    }
  });

  // ✅ Photo Gallery Modal Logic
  const photoBtn = document.getElementById('photoBtn');
  const photoModal = document.getElementById('photoModal');
  const closeGallery = document.getElementById('closeGallery');
  const galleryImage = document.getElementById('galleryImage');
  const nextPhoto = document.getElementById('nextPhoto');
  const prevPhoto = document.getElementById('prevPhoto');

  const photos = ['k.jpg', "ey.jpg", "c.jpg",'n.jpg', 't.jpg', 'h.jpg', 'j.jpg', ]; // your image files
  const captions = [
 
  "Whispers of the Hills. Beneath the watchful sky, the mountains breathe life into the lush green forest — a quiet reminder that peace is found where nature still reigns..",
  "Activity.",
  "Calm Before the Grind. On a quiet rainy afternoon, i stood there under the shelter, sipping on a drink and letting the world slow down for a moment. Life was busy, full of goals and responsibilities, but right now — this was my pause button. A small reminder that sometimes we need to enjoy the little things before diving back into the hustle."
  ,
    "CURICULUM VITAE.",
  "Practicing my editing skills.",
  "CHIKA MUNA!",
  "Just a random photo.",
];
  let currentPhoto = 0;

  photoBtn.addEventListener('click', () => {
  photoModal.style.display = 'flex';
  galleryImage.src = photos[currentPhoto];
  galleryCaption.textContent = captions[currentPhoto];
});

closeGallery.addEventListener('click', () => {
  photoModal.style.display = 'none';
});

nextPhoto.addEventListener('click', () => {
  currentPhoto = (currentPhoto + 1) % photos.length;
  galleryImage.src = photos[currentPhoto];
  galleryCaption.textContent = captions[currentPhoto];
});

prevPhoto.addEventListener('click', () => {
  currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;
  galleryImage.src = photos[currentPhoto];
  galleryCaption.textContent = captions[currentPhoto];
});

  // 😱 Jumpscare sequence (replaces old surprise modal)
  const surpriseBtn     = document.getElementById('surpriseBtn');
  const jumpscareModal  = document.getElementById('jumpscareModal');
  const jumpscareSound  = document.getElementById('jumpscareSound');
  const bloodOverlay    = document.getElementById('bloodOverlay');
  const gotchaText      = document.getElementById('gotchaText');
  const scareImg        = document.querySelector('.jumpscare-img');

  surpriseBtn.addEventListener('click', (e) => {
    e.preventDefault();
    jumpscareModal.style.display = 'flex';
    jumpscareSound.currentTime = 0;
    jumpscareSound.play().catch(() => {});

    setTimeout(() => {
      scareImg.style.opacity = 0;
      bloodOverlay.classList.add('show');

      setTimeout(() => {
        gotchaText.classList.add('show');
      }, 200);

      setTimeout(() => {
        jumpscareModal.style.display = 'none';
        scareImg.style.opacity = 1;
        bloodOverlay.classList.remove('show');
        gotchaText.classList.remove('show');
        jumpscareSound.pause();
      }, 2000);

    }, 2500);
  });

  // Optional early close
  jumpscareModal.addEventListener('click', () => {
    jumpscareModal.style.display = 'none';
    scareImg.style.opacity = 1;
    bloodOverlay.classList.remove('show');
    gotchaText.classList.remove('show');
    jumpscareSound.pause();
  });

});
// 🎬 Video Modal Logic
const videoCards = document.querySelectorAll('.video-card');
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const closeVideo = document.getElementById('closeVideo');

videoCards.forEach(card => {
    card.addEventListener('click', () => {
        const videoSrc = card.getAttribute('data-video');
        modalVideo.src = videoSrc;
        videoModal.style.display = 'flex';
        modalVideo.play();
    });
});

closeVideo.addEventListener('click', () => {
    videoModal.style.display = 'none';
    modalVideo.pause();
    modalVideo.src = "";
});

videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.style.display = 'none';
        modalVideo.pause();
        modalVideo.src = "";
    }
});
