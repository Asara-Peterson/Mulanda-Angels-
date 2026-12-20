document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // 2. Dynamic Copyright Year
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 3. Form Handling (Application & Inquiry Forms)
    const handleFormSubmit = (formId, messageId, successText) => {
        const form = document.getElementById(formId);
        const msgBox = document.getElementById(messageId);
        if (!form || !msgBox) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            msgBox.className = 'feedback-msg success';
            msgBox.innerHTML = `<i class="fas fa-check-circle"></i> ${successText}`;
            msgBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            form.reset();
        });
    };

    handleFormSubmit(
        'application-form',
        'application-feedback',
        'Thank you! Your application has been received (demo). Our Admissions Office will contact you within 2 working days.'
    );

    handleFormSubmit(
        'inquiry-form',
        'inquiry-feedback',
        'Thank you for reaching out! Your inquiry has been sent successfully (demo). We will reply shortly.'
    );

    // 4. Back to Top Button
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('show', window.scrollY > 300);
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 5. Homepage Hero Continuous Looping Background Slider
    const slider = document.getElementById('hero-slider');
    const slides = slider ? slider.querySelectorAll('.hero-slide') : [];
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    const dotsContainer = document.getElementById('hero-dots');

    if (slider && slides.length > 0) {
        let currentIndex = 0;
        let autoSlideTimer;
        const intervalMs = 5000; // Change slide every 5 seconds

        // Build indicator dots dynamically
        const dots = [];
        if (dotsContainer) {
            slides.forEach((_, idx) => {
                const dot = document.createElement('button');
                dot.className = idx === 0 ? 'slider-dot active' : 'slider-dot';
                dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
                dot.addEventListener('click', () => {
                    goToSlide(idx);
                    restartAutoSlide();
                });
                dotsContainer.appendChild(dot);
                dots.push(dot);
            });
        }

        const goToSlide = (index) => {
            slides[currentIndex].classList.remove('active');
            if (dots[currentIndex]) dots[currentIndex].classList.remove('active');

            // Wrap around seamlessly for continuous looping
            currentIndex = (index + slides.length) % slides.length;

            slides[currentIndex].classList.add('active');
            if (dots[currentIndex]) dots[currentIndex].classList.add('active');
        };

        const nextSlide = () => goToSlide(currentIndex + 1);
        const prevSlide = () => goToSlide(currentIndex - 1);

        const startAutoSlide = () => {
            autoSlideTimer = setInterval(nextSlide, intervalMs);
        };

        const restartAutoSlide = () => {
            clearInterval(autoSlideTimer);
            startAutoSlide();
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                restartAutoSlide();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                restartAutoSlide();
            });
        }

        // Pause auto-loop while hovering on desktop
        slider.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
        slider.addEventListener('mouseleave', restartAutoSlide);

        // Start continuous loop
        startAutoSlide();
    }
});