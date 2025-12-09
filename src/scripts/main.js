// Client modal functionality
const modal = document.getElementById('clientModal');
const closeBtn = document.querySelector('.client-modal-close');
const clientLogos = document.querySelectorAll('.client-logo');
const carouselTrack = document.querySelector('.clients-carousel-track');

if (modal && closeBtn && clientLogos.length > 0) {
    // Open modal on logo click
    clientLogos.forEach(logo => {
        logo.addEventListener('click', () => {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
            // Pause carousel animation
            if (carouselTrack) {
                carouselTrack.style.animationPlayState = 'paused';
            }
        });
    });

    // Close modal on close button click
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        // Resume carousel animation
        if (carouselTrack) {
            carouselTrack.style.animationPlayState = 'running';
        }
    });

    // Close modal on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
            // Resume carousel animation
            if (carouselTrack) {
                carouselTrack.style.animationPlayState = 'running';
            }
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
            // Resume carousel animation
            if (carouselTrack) {
                carouselTrack.style.animationPlayState = 'running';
            }
        }
    });
}

// Header blur on scroll
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (header) {
        const scrollTop = window.scrollY;
        const maxScroll = window.innerHeight;
        const blurAmount = Math.min((scrollTop / maxScroll) * 10, 10);
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        header.style.backdropFilter = `blur(${blurAmount}px)`;
        
        if (currentTheme === 'light') {
            header.style.backgroundColor = `rgba(217, 217, 217, ${Math.min(scrollTop / 300, 0.5)})`;
        } else {
            header.style.backgroundColor = `rgba(68, 68, 68, ${Math.min(scrollTop / 300, 0.5)})`;
        }
    }
});

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const translateIcon = document.querySelector('.translate-icon');
const logo = document.querySelector('.logo');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);

// Update theme icon based on current theme
function updateThemeIcon() {
    const theme = htmlElement.getAttribute('data-theme');
    if (themeIcon) {
        themeIcon.src = theme === 'dark' ? 'images/sunwhite.png' : 'images/moondark.png';
    }
    if (translateIcon) {
        translateIcon.src = theme === 'dark' ? 'images/transwhite.png' : 'images/transdark.png';
    }
    if (logo) {
        logo.src = theme === 'dark' ? 'images/devswhite.png' : 'images/devs.png';
    }
}

// Initialize icon
updateThemeIcon();

// Theme toggle functionality
themeToggle.addEventListener('click', function() {
    const theme = htmlElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
});

// Translation functionality
let currentLanguage = 'pt';
const translateBtn = document.querySelector('.translate-btn');

if (translateBtn) {
    translateBtn.addEventListener('click', function() {
        currentLanguage = currentLanguage === 'pt' ? 'en' : 'pt';
        updateLanguage();
    });
}

function updateLanguage() {
    // Update navigation links
    document.querySelectorAll('[data-pt][data-en]').forEach(el => {
        // Skip elements that contain images (like translate button)
        if (el.getAttribute('data-pt') && el.getAttribute('data-en') && !el.querySelector('img')) {
            el.textContent = currentLanguage === 'pt' ? el.getAttribute('data-pt') : el.getAttribute('data-en');
        }
    });

    // Update input placeholders
    const inputName = document.getElementById('input-name');
    const inputPhone = document.getElementById('input-phone');
    const inputSubject = document.getElementById('input-subject');
    const inputMessage = document.getElementById('input-message');
    const submitBtn = document.getElementById('submit-btn');

    if (inputName) inputName.placeholder = currentLanguage === 'pt' ? inputName.getAttribute('data-pt') : inputName.getAttribute('data-en');
    if (inputPhone) inputPhone.placeholder = currentLanguage === 'pt' ? inputPhone.getAttribute('data-pt') : inputPhone.getAttribute('data-en');
    if (inputSubject) inputSubject.placeholder = currentLanguage === 'pt' ? inputSubject.getAttribute('data-pt') : inputSubject.getAttribute('data-en');
    if (inputMessage) inputMessage.placeholder = currentLanguage === 'pt' ? inputMessage.getAttribute('data-pt') : inputMessage.getAttribute('data-en');
    if (submitBtn) submitBtn.textContent = currentLanguage === 'pt' ? submitBtn.getAttribute('data-pt') : submitBtn.getAttribute('data-en');

    // Update hero description
    const heroDescPt = document.getElementById('hero-desc-pt');
    const heroDescEn = document.getElementById('hero-desc-en');
    if (heroDescPt && heroDescEn) {
        heroDescPt.style.display = currentLanguage === 'pt' ? 'block' : 'none';
        heroDescEn.style.display = currentLanguage === 'en' ? 'block' : 'none';
    }

    // Update CTA buttons
    const ctaBtnPt = document.getElementById('cta-btn-pt');
    const ctaBtnEn = document.getElementById('cta-btn-en');
    if (ctaBtnPt && ctaBtnEn) {
        ctaBtnPt.style.display = currentLanguage === 'pt' ? 'inline-block' : 'none';
        ctaBtnEn.style.display = currentLanguage === 'en' ? 'inline-block' : 'none';
    }

    // Update about section
    const aboutText1 = document.getElementById('about-text-1');
    const aboutText2 = document.getElementById('about-text-2');
    if (aboutText1 && aboutText2) {
        aboutText1.textContent = currentLanguage === 'pt' ? aboutText1.getAttribute('data-pt') : aboutText1.getAttribute('data-en');
        aboutText2.textContent = currentLanguage === 'pt' ? aboutText2.getAttribute('data-pt') : aboutText2.getAttribute('data-en');
    }

    // Update contact description
    const contactDesc = document.getElementById('contact-desc');
    if (contactDesc) {
        const text = currentLanguage === 'pt' ? contactDesc.getAttribute('data-pt') : contactDesc.getAttribute('data-en');
        contactDesc.innerHTML = text.replace(/&lt;br&gt;/g, '<br>');
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form handling
const contactForm = document.getElementById('contactForm');
const submitButton = document.querySelector('.submit-button');

// Disable submit button initially
if (submitButton) {
    submitButton.disabled = true;
    submitButton.style.opacity = '0.5';
    submitButton.style.cursor = 'not-allowed';
}

// Callback for reCAPTCHA verification
function onRecaptchaSuccess(token) {
    if (submitButton) {
        submitButton.disabled = false;
        submitButton.style.opacity = '1';
        submitButton.style.cursor = 'pointer';
    }
}

// Callback for reCAPTCHA expiration
function onRecaptchaExpired() {
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.style.opacity = '0.5';
        submitButton.style.cursor = 'not-allowed';
    }
}

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(this);
        const data = {
            nome: this.querySelector('input[placeholder="Nome"]').value,
            email: this.querySelector('input[placeholder="E-mail"]').value,
            telefone: this.querySelector('input[placeholder="Telefone"]').value,
            assunto: this.querySelector('input[placeholder="Assunto"]').value,
            mensagem: this.querySelector('textarea[placeholder="Mensagem"]').value
        };
        
        // Basic validation
        if (!data.nome || !data.email || !data.telefone || !data.assunto || !data.mensagem) {
            alert('Por favor, preencha todos os campos.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Por favor, insira um email válido.');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\-\(\)\.+]+$/;
        if (!phoneRegex.test(data.telefone)) {
            alert('Por favor, insira um telefone válido.');
            return;
        }
        
        // Simulate form submission
        console.log('Formulário enviado:', data);
        alert('Obrigado por entrar em contato! Em breve retornaremos sua mensagem.');
        this.reset();
    });
}

// CTA Button scroll to contact
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}