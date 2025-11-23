document.addEventListener("DOMContentLoaded", () => {
    const reveals = [...document.querySelectorAll(".reveal")];
    const navLinks = document.querySelector(".nav-links");
    const menuToggle = document.querySelector(".menu-toggle");
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
    const bodyPage = document.body.dataset.page;

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    reveals.forEach(el => observer.observe(el));

    // Smooth scroll for internal anchors.
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", evt => {
            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);
            if (target) {
                evt.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // Active page highlight.
    if (bodyPage) {
        document.querySelectorAll(`a[data-page="${bodyPage}"]`).forEach(link => {
            link.classList.add("active");
            const parent = link.closest(".has-dropdown");
            if (parent) parent.classList.add("open");
        });
    }

    // Mobile menu toggle.
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
        navLinks.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => navLinks.classList.remove("open"));
        });
    }

    // Dropdown toggle for touch/mobile.
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener("click", evt => {
            const isMobile = window.innerWidth <= 720;
            if (isMobile) {
                evt.preventDefault();
                toggle.parentElement.classList.toggle("open");
            }
        });
    });

    // Count-up animation.
    const counters = document.querySelectorAll("[data-count-target]");
    const counterObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.countTarget, 10);
                    const duration = 1200;
                    let start = null;
                    const from = parseInt(el.dataset.countFrom || "0", 10);
                    const step = timestamp => {
                        if (!start) start = timestamp;
                        const progress = Math.min((timestamp - start) / duration, 1);
                        const value = Math.floor(progress * (target - from) + from);
                        el.textContent = value.toLocaleString();
                        if (progress < 1) {
                            requestAnimationFrame(step);
                        }
                    };
                    requestAnimationFrame(step);
                    counterObserver.unobserve(el);
                }
            });
        },
        { threshold: 0.3 }
    );
    counters.forEach(c => counterObserver.observe(c));

    // Value meter animation.
    const meters = document.querySelectorAll(".value-meter");
    const meterObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    meterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.4 }
    );
    meters.forEach(m => meterObserver.observe(m));
});
