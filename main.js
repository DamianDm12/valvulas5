document.addEventListener('DOMContentLoaded', () => {
    const hamburgerButton = document.getElementById('hamburger-button');
    const navLinks = document.getElementById('navLinks');
    const navbar = document.querySelector('.navbar');

    hamburgerButton.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Lógica del Carrusel
    const carouselTrack = document.querySelector('.carousel-track');
    if (carouselTrack) {
        const slides = Array.from(carouselTrack.children);
        const prevButton = document.querySelector('.carousel-button.prev');
        const nextButton = document.querySelector('.carousel-button.next');
        let currentIndex = 0;
        let itemsPerView = 3;

        function updateItemsPerView() {
            if (window.innerWidth <= 900) {
                itemsPerView = 1;
            } else if (window.innerWidth <= 1200) {
                itemsPerView = 2;
            } else {
                itemsPerView = 3;
            }
            updateCarousel();
        }

        function updateCarousel() {
            const slideWidth = slides[0].offsetWidth + 20;
            carouselTrack.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

            prevButton.disabled = currentIndex === 0;
            nextButton.disabled = currentIndex >= slides.length - itemsPerView;
        }

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        nextButton.addEventListener('click', () => {
            if (currentIndex < slides.length - itemsPerView) {
                currentIndex++;
                updateCarousel();
            }
        });

        window.addEventListener('resize', () => {
            currentIndex = 0;
            updateItemsPerView();
        });
        updateItemsPerView();
    }

    // MODAL DE IMÁGENES
    const galleryImages = Array.from(document.querySelectorAll('.gallery-item img'));
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeModal = document.getElementById('closeModal');

    galleryImages.forEach(image => {
        image.addEventListener('click', () => {
            modalImage.src = image.getAttribute('data-img-src');
            modal.classList.add('active');
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        modalImage.src = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            modalImage.src = '';
        }
    });

    // Animación de aparición
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});