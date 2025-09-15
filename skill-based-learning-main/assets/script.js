document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navRight = document.getElementById("navRight");
    const icon = themeToggle.querySelector("i");
    const searchBar = document.querySelector(".search-bar");
    const domainCards = document.querySelectorAll(".domain-card");

    // Check for saved theme preference or use system preference
    if (
        localStorage.getItem("theme") === "dark" ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches &&
            !localStorage.getItem("theme"))
    ) {
        document.body.classList.add("dark-mode");
        icon.classList.replace("fa-moon", "fa-sun");
    }

    // Theme toggle functionality
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            icon.classList.replace("fa-moon", "fa-sun");
        } else {
            localStorage.setItem("theme", "light");
            icon.classList.replace("fa-sun", "fa-moon");
        }
    });

    // Mobile menu functionality
    mobileMenuBtn.addEventListener("click", function () {
        navRight.classList.toggle("active");

        if (navRight.classList.contains("active")) {
            mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", function (event) {
        if (
            !event.target.closest(".nav-right") &&
            !event.target.closest(".mobile-menu-btn")
        ) {
            navRight.classList.remove("active");
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Search functionality
    searchBar.addEventListener("input", function () {
        const searchTerm = searchBar.value.toLowerCase();

        domainCards.forEach(card => {
            const title = card.querySelector(".card-title").textContent.toLowerCase();
            const description = card.querySelector(".card-description").textContent.toLowerCase();

            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });

    // Add click event to cards
    domainCards.forEach(card => {
        card.addEventListener("click", function () {
            const domain = card.querySelector(".card-title").textContent;
            alert(`You selected: ${domain}`);
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const slider = document.querySelector('.testimonials-slider');
    const slides = document.querySelectorAll('.testimonial-card');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');
    const dotsContainer = document.querySelector('.slider-dots');

    let currentIndex = 0;
    const slideCount = slides.length;

    // Create dots for each slide
    for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            goToSlide(i);
        });
        dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll('.slider-dot');

    // Function to update slider position
    function updateSlider() {
        const slideWidth = slides[0].offsetWidth + 32; // 32px is the gap
        slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

        // Update active dot
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    // Go to specific slide
    function goToSlide(index) {
        currentIndex = index;
        if (currentIndex >= slideCount) currentIndex = 0;
        if (currentIndex < 0) currentIndex = slideCount - 1;
        updateSlider();
    }

    // Next slide
    function nextSlide() {
        currentIndex++;
        if (currentIndex >= slideCount) currentIndex = 0;
        updateSlider();
    }

    // Previous slide
    function prevSlide() {
        currentIndex--;
        if (currentIndex < 0) currentIndex = slideCount - 1;
        updateSlider();
    }

    // Event listeners for buttons
    nextButton.addEventListener('click', nextSlide);
    prevButton.addEventListener('click', prevSlide);

    // Auto-play the slider
    let autoPlayInterval = setInterval(nextSlide, 5000);

    // Pause auto-play when hovering over slider
    const sliderContainer = document.querySelector('.testimonials-slider-container');
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });
    sliderContainer.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(nextSlide, 5000);
    });

    // Make slider responsive to window resize
    window.addEventListener('resize', updateSlider);
});