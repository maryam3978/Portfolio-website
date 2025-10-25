// ===== CONSTANTS =====
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const themeToggle = document.getElementById('theme-toggle');
const themeText = document.querySelector('.theme-text');
const sections = document.querySelectorAll('section[id]');
const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const currentYear = document.getElementById('current-year');
// document.getElementById('modal-live-link').href = project.liveLink || "#";
// document.getElementById('modal-code-link').href = project.codeLink || "#";


// ===== MOBILE MENU FUNCTIONALITY =====
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Close menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ===== THEME TOGGLE FUNCTIONALITY =====
let isGradientMode = true;

function toggleTheme() {
    const body = document.body;
    
    if (isGradientMode) {
        body.setAttribute('data-theme', 'bw');
        themeText.textContent = 'B&W Mode';
        isGradientMode = false;
    } else {
        body.removeAttribute('data-theme');
        themeText.textContent = 'Gradient Mode';
        isGradientMode = true;
    }
    
    // Store theme preference
    localStorage.setItem('theme', isGradientMode ? 'gradient' : 'bw');
}

themeToggle.addEventListener('click', toggleTheme);

// Load saved theme
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'bw') {
        toggleTheme();
    }
});

// ===== ACTIVE NAVIGATION LINK =====
function scrollActive() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector('.nav__link[href*=' + sectionId + ']');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active-link'));
            if (navLink) navLink.classList.add('active-link');
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ===== SMOOTH SCROLLING =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Smooth scrolling for hero scroll button
const heroScrollLink = document.querySelector('.hero__scroll-link');
if (heroScrollLink) {
    heroScrollLink.addEventListener('click', (e) => {
        e.preventDefault();
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            const offsetTop = aboutSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// Smooth scrolling for CTA buttons
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== HEADER BACKGROUND ON SCROLL =====
function scrollHeader() {
    const header = document.getElementById('header');
    if (window.scrollY >= 80) {
        header.style.background = 'rgba(5, 5, 5, 0.95)';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.background = 'rgba(5, 5, 5, 0.9)';
        header.style.boxShadow = 'none';
    }
}

window.addEventListener('scroll', scrollHeader);

// ===== SCROLL ANIMATIONS =====
function animateOnScroll() {
    const elements = document.querySelectorAll('.section__title, .section__subtitle, .about__stat, .project__card, .service__card, .skill');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.setAttribute('data-aos', 'fade-up');
            element.classList.add('aos-animate');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);

// ===== SKILLS ANIMATION =====
function animateSkills() {
    const skillsSection = document.querySelector('.about');
    const skillBars = document.querySelectorAll('.skill__progress');
    const skillsTop = skillsSection.getBoundingClientRect().top;
    
    if (skillsTop < window.innerHeight / 2) {
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        });
    }
}

let skillsAnimated = false;
window.addEventListener('scroll', () => {
    if (!skillsAnimated) {
        animateSkills();
        skillsAnimated = true;
    }
});

// ===== PROJECT MODAL FUNCTIONALITY =====
// const projectData = {
//     1: {
//         title: 'Palindrome Checker',
//         image: 'https://hamzahzanoon.github.io/Emperor/imges/Palindrome%20Checker.png',
//         description: 'A simple yet interactive web application that checks whether a word or sentence is a palindrome — meaning it reads the same forwards and backwards (e.g., madam, level, civic)..',
//         technologies: ['Html', 'Javascript', 'CSS', 'Stripe API'],
//         liveLink: 'https://creative-basbousa-867fbe.netlify.app/',
//         codeLink: '#'
        
//     },
//     2: {
//         title: 'Quize App',
//         image: 'https://repository-images.githubusercontent.com/182525249/aadd7a80-54fe-11eb-9872-ccd06b8789b6',
//         description: 'QuizApp is the perfect trivia app to test your knowledge and general knowledge and train your brain. Become a true quiz master!',
//         technologies: ['Html', 'Css', 'Javascript', ],
//         // liveLink: 'fluffy-stroopwafel-26a23f.netlify.app',
//         // codeLink: 'fluffy-stroopwafel-26a23f.netlify.app'
//     },
//     3: {
//         title: 'Pomodro App',
//         image: 'https://lh3.googleusercontent.com/frn4WyFNdrJtHzDgKkfKNLxxBRz-TfCUplE9R4wn8vT98frHPXJcyWA6AV3zMBV8M2JlslnofdO5jOQN1Qb_uGa8jw=s1280-w1280-h800',
//         description: 'Intuitive fitness tracking application with gamification elements to encourage user engagement. Features include workout planning, progress tracking, social challenges, and personalized recommendations. The design emphasizes usability and motivation through carefully crafted UI elements and smooth interactions.',
//         technologies: ['Figma', 'Principle', 'React Native', 'Firebase'],
//         liveLink: '#',
//         codeLink: '#'
//     },
//     4: {
//         title: 'Corporate Website',
//         image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=720&h=400&fit=crop',
//         description: 'Professional website redesign with focus on conversion optimization and user experience. The project included comprehensive UX research, wireframing, prototyping, and development. Features include dynamic content management, SEO optimization, and integration with business tools for lead generation.',
//         technologies: ['HTML/CSS', 'JavaScript', 'WordPress', 'PHP', 'SEO'],
//         liveLink: '#',
//         codeLink: '#'
//     }
// };

// Open project modal
document.querySelectorAll('.project__card').forEach(card => {
    card.addEventListener('click', () => {
        const projectId = card.getAttribute('data-project');
        const project = projectData[projectId];
        
        if (project) {
            document.getElementById('modal-title').textContent = project.title;
            document.getElementById('modal-image').src = project.image;
            document.getElementById('modal-image').alt = project.title;
            document.getElementById('modal-description').textContent = project.description;
            document.getElementById('modal-live-link').href = project.liveLink;
            document.getElementById('modal-code-link').href = project.codeLink;
            
            // Update technologies
            const techContainer = document.getElementById('modal-tech');
            techContainer.innerHTML = '';
            project.technologies.forEach(tech => {
                const techTag = document.createElement('span');
                techTag.className = 'tech__tag';
                techTag.textContent = tech;
                techContainer.appendChild(techTag);
            });
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close project modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===== CONTACT FORM FUNCTIONALITY =====
function showToast(message, type = 'success') {
    const toastMessage = document.querySelector('.toast__message');
    const toastIcon = document.querySelector('.toast__icon');
    
    toastMessage.textContent = message;
    
    if (type === 'success') {
        toastIcon.className = 'fas fa-check-circle toast__icon';
        toast.style.background = 'linear-gradient(135deg, #00f5a0, #00d9f5)';
    } else if (type === 'error') {
        toastIcon.className = 'fas fa-exclamation-circle toast__icon';
        toast.style.background = 'linear-gradient(135deg, #ff4757, #ff3742)';
    }
    
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// Form validation and submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();
    
    // Validation
    if (!name || !email || !message) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Show success message
        showToast('Message sent successfully! I\'ll get back to you soon.');
        
        // Remove focus styles
        document.querySelectorAll('.form__input').forEach(input => {
            input.blur();
        });
    }, 2000);
});

// ===== FORM ENHANCEMENT =====
// Enhanced form interactions
document.querySelectorAll('.form__input').forEach(input => {
    // Focus and blur effects
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
        if (input.value.trim() === '') {
            input.parentElement.classList.remove('filled');
        } else {
            input.parentElement.classList.add('filled');
        }
    });
    
    // Input validation feedback
    input.addEventListener('input', () => {
        const value = input.value.trim();
        
        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                input.style.borderColor = '#ff4757';
            } else {
                input.style.borderColor = '';
            }
        }
        
        if (input.hasAttribute('required')) {
            if (value) {
                input.style.borderColor = '#00f5a0';
            } else {
                input.style.borderColor = '';
            }
        }
    });
});

// ===== PARTICLE ANIMATION =====
function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'hero__particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    
    const heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
        heroBg.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 15000);
    }
}

// Create particles periodically
setInterval(createParticle, 3000);

// ===== PERFORMANCE OPTIMIZATIONS =====
// Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
const throttledScrollActive = throttle(scrollActive, 100);
const throttledScrollHeader = throttle(scrollHeader, 100);
const throttledAnimateOnScroll = throttle(animateOnScroll, 100);

window.removeEventListener('scroll', scrollActive);
window.removeEventListener('scroll', scrollHeader);
window.removeEventListener('scroll', animateOnScroll);

window.addEventListener('scroll', throttledScrollActive);
window.addEventListener('scroll', throttledScrollHeader);
window.addEventListener('scroll', throttledAnimateOnScroll);

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.section__title, .section__subtitle, .about__stat, .project__card, .service__card, .skill, .contact__item'
    );
    
    animatedElements.forEach(el => {
        el.setAttribute('data-aos', 'fade-up');
        observer.observe(el);
    });
});

// ===== UPDATE CURRENT YEAR =====
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// ===== KEYBOARD NAVIGATION =====
// Enhanced keyboard navigation
document.addEventListener('keydown', (e) => {
    // Focus management for modal
    if (modal.classList.contains('active')) {
        const focusableElements = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }
});

// ===== ACCESSIBILITY ENHANCEMENTS =====
// Skip to content link
const skipLink = document.createElement('a');
skipLink.href = '#main';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: var(--primary-color);
    color: white;
    padding: 8px;
    text-decoration: none;
    transition: top 0.3s;
    z-index: 9999;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// Add main landmark
const main = document.querySelector('.main');
if (main) {
    main.setAttribute('id', 'main');
}

// ===== REDUCED MOTION SUPPORT =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Disable animations for users who prefer reduced motion
    document.documentElement.style.setProperty('--transition', 'none');
    document.documentElement.style.setProperty('--transition-slow', 'none');
    
    // Remove particle animations
    const particles = document.querySelectorAll('.hero__particle');
    particles.forEach(particle => {
        particle.style.animation = 'none';
    });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    // Could implement user-friendly error reporting here
});

// ===== FINAL INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initial scroll check
    scrollActive();
    scrollHeader();
    animateOnScroll();
    
    // Set initial year
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
    
    console.log('Portfolio website initialized successfully!');
});

// ===== SERVICE WORKER REGISTRATION (Optional) =====
// Uncomment if you want to add offline functionality
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
*/
// const projects = [
//   {
//     title: 'Portfolio Website',
//     image: 'portfolio.jpg',
//     description: 'My personal portfolio website.',
//     technologies: ['HTML', 'CSS', 'JS'],
//     liveLink: 'https://ahmad-portfolio.netlify.app',
//     codeLink: 'https://github.com/ahmad123/portfolio'
//   },
//   {
//     title: 'Quiz App',
//     image: 'https://repository-images.githubusercontent.com/182525249/aadd7a80-54fe-11eb-9872-ccd06b8789b6',
//     description: 'A fun and interactive quiz app built using HTML, CSS, and JavaScript. It includes a 15-minute timer, animated welcome screen, and congratulatory message for passing users.',
//     technologies: ['HTML', 'CSS', 'JavaScript'],
//     liveLink: 'https://fluffy-stroopwafel-26a23f.netlify.app',
//     codeLink: 'https://fluffy-stroopwafel-26a23f.netlify.app'
//   }
// ];
