// Theme Toggle
const toggleBtn = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    icon.classList.replace('bi-moon', 'bi-brightness-high');
}

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    
    if (isDark) {
        icon.classList.replace('bi-moon', 'bi-brightness-high');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.replace('bi-brightness-high', 'bi-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Navbar background on scroll
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-sm');
    } else {
        navbar.classList.remove('shadow-sm');
    }
});

// EmailJS
emailjs.init("wHSR5EHFdBCf1372a");

const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
    formStatus.innerHTML = '';
    
    emailjs.sendForm("service_i63aqww", "template_fnze6mw", this)
        .then(function() {
            formStatus.innerHTML = '<div class="alert alert-success"><i class="bi bi-check-circle me-2"></i>Message sent successfully!</div>';
            contactForm.reset();
        })
        .catch(function(error) {
            console.error("EmailJS Error:", error);
            formStatus.innerHTML = '<div class="alert alert-danger"><i class="bi bi-exclamation-circle me-2"></i>Failed to send message. Please try again later.</div>';
        })
        .finally(function() {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';
        });
});

// Back to top smooth scroll
document.querySelector('.back-to-top').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});