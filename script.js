document.addEventListener('DOMContentLoaded', function () {
    'use strict';
    
    const components = {
        header: `
        <nav class="navbar navbar-expand-lg navbar-dark fixed-top">
            <div class="container">
                <a class="navbar-brand" href="index.html">My Portfolio</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                        <li class="nav-item"><a class="nav-link" href="html.html">HTML</a></li>
                        <li class="nav-item"><a class="nav-link" href="css.html">CSS</a></li>
                        <li class="nav-item"><a class="nav-link" href="bootstrap.html">Bootstrap</a></li>
                        <li class="nav-item"><a class="nav-link" href="javascript.html">JavaScript</a></li>
                        <li class="nav-item"><a class="nav-link" href="projects.html">Projects</a></li>
                    </ul>
                </div>
            </div>
        </nav>`,

        footer: `
        <footer class="bg-dark text-white text-center py-4 mt-5">
            <div class="container">
                <p class="mb-0">&copy; ${new Date().getFullYear()} CET-138 Portfolio | Ninson Lama </p>
            </div>
        </footer>`
    };

    // This helps to get the header and footer for all the pages
    const headerPlaceholder = document.getElementById('header-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (headerPlaceholder) headerPlaceholder.innerHTML = components.header;
    if (footerPlaceholder) footerPlaceholder.innerHTML = components.footer;

    const currentPage = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    document.querySelectorAll('.smooth-scroll').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    document.querySelectorAll('.fade-in-section').forEach(el => {
        const fadeInObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('is-visible');
            });
        }, { threshold: 0.1 });

        fadeInObserver.observe(el);
    });
    console.log('🚀 Portfolio scripts loaded successfully!');
});