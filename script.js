document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Mobile Menu Toggle
    const mobileToggle = document.querySelector(".mobile-toggle");
    const nav = document.querySelector(".nav");

    mobileToggle.addEventListener("click", function() {
        nav.classList.toggle("active");
    });

    // Close mobile menu when a link is clicked
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            nav.classList.remove("active");
        });
    });

    // 2. Audio Player (Background Music)
    const musicToggle = document.getElementById("musicToggle");
    const bgMusic = document.getElementById("bgMusic");
    let isPlaying = false;

    musicToggle.addEventListener("click", function() {
        if (!isPlaying) {
            bgMusic.play().then(() => {
                isPlaying = true;
                musicToggle.classList.add("playing");
                musicToggle.querySelector("span").textContent = "Jeda Musik";
            }).catch(error => {
                console.log("Autoplay dicegah oleh browser:", error);
            });
        } else {
            bgMusic.pause();
            isPlaying = false;
            musicToggle.classList.remove("playing");
            musicToggle.querySelector("span").textContent = "Putar Musik";
        }
    });

    // 3. Modals (Secret Letter)
    const openLetterBtn = document.getElementById("openLetterBtn");
    const loveLetterTrigger = document.getElementById("loveLetterTrigger");
    const letterModal = document.getElementById("letterModal");
    const closeModal = document.querySelector(".close-modal");

    function showModal() {
        letterModal.classList.add("active");
        createHeartsEffect();
    }

    function hideModal() {
        letterModal.classList.remove("active");
    }

    if (openLetterBtn) openLetterBtn.addEventListener("click", showModal);
    if (loveLetterTrigger) loveLetterTrigger.addEventListener("click", showModal);
    if (closeModal) closeModal.addEventListener("click", hideModal);

    window.addEventListener("click", function(e) {
        if (e.target === letterModal) {
            hideModal();
        }
    });

    // 4. Subtle Heart Particle Effect on Open Letter
    function createHeartsEffect() {
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement("div");
            heart.classList.add("floating-heart");
            heart.innerHTML = "❤️";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.top = Math.random() * 100 + "vh";
            heart.style.fontSize = Math.random() * 15 + 10 + "px";
            heart.style.position = "fixed";
            heart.style.zIndex = "1200";
            heart.style.pointerEvents = "none";
            heart.style.opacity = Math.random() * 0.7 + 0.3;
            heart.style.transform = `translateY(0px) rotate(${Math.random() * 360}deg)`;
            heart.style.transition = "transform 3s ease-out, opacity 3s ease-out";
            
            document.body.appendChild(heart);

            setTimeout(() => {
                heart.style.transform = `translateY(-150px) rotate(${Math.random() * 360}deg)`;
                heart.style.opacity = "0";
            }, 100);

            setTimeout(() => {
                heart.remove();
            }, 3000);
        }
    }

    // 5. Intersection Observer for Scroll Animations
    const sections = document.querySelectorAll("section");
    const observerOptions = {
        root: null,
        threshold: 0.15,
    };

    const sectionObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in-visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add("fade-in-section");
        sectionObserver.observe(section);
    });
});