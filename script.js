// Main JavaScript for STACKLY

document.addEventListener('DOMContentLoaded', function() {
    // State management
    let currentPage = 'home';
    
    // Elements
    const initScreen = document.getElementById('initScreen');
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('[data-page]');
    const scrollLinks = document.querySelectorAll('.scroll-link');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    const trustedLinks = document.querySelectorAll('.trusted-link');
    const footer404Links = document.querySelectorAll('.footer-link-404');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('header');
    const logo = document.querySelector('.logo');
    const footerLogo = document.querySelector('.footer-logo');
    const authLogos = document.querySelectorAll('.auth-logo');
    const socialLinks = document.querySelectorAll('.social-link');
    const contactForm = document.getElementById('contactForm');
    const contactForm2 = document.getElementById('contactForm2');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const newsletterForm = document.getElementById('newsletterForm');
    const termsLink = document.getElementById('termsLink');
    const privacyLink = document.getElementById('privacyLink');
    const termsLinkFooter = document.getElementById('termsLinkFooter');
    const privacyLinkFooter = document.getElementById('privacyLinkFooter');
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Page navigation function
    function showPage(pageId) {
        window.location.hash = pageId;
        
        pages.forEach(page => {
            page.classList.remove('active-page');
        });
        
        const targetPage = document.getElementById(pageId + '-page');
        if (targetPage) {
            targetPage.classList.add('active-page');
            currentPage = pageId;
            
            closeMobileMenu();
            
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            updateActiveNavLink();
            
            // Start counters if on home pages
            if (pageId === 'home' || pageId === 'home2') {
                setTimeout(animateCounters, 500);
            }
            
            // Reinitialize scroll animations for new page
            setTimeout(initScrollAnimations, 100);
        }
    }
    
    // FIXED: Smart scroll function that works on ALL pages
    function scrollToSection(sectionId) {
        // Remove the # from the sectionId
        const id = sectionId.replace('#', '');
        
        // Determine which section to look for based on current page
        let targetId = id;
        
        // If we're on home2, we need to look for sections with '2' suffix
        if (currentPage === 'home2') {
            // Check if this is a main section that has a '2' version
            if (id === 'about' || id === 'services' || id === 'projects' || id === 'contact' || id === 'dashboard' || id === 'solutions') {
                targetId = id + '2';
            }
        }
        
        // If we're on home, we need to look for sections without '2' suffix
        if (currentPage === 'home') {
            // If someone clicked a link with '2', remove it
            if (id.endsWith('2')) {
                targetId = id.slice(0, -1);
            }
        }
        
        // Find the section
        const section = document.getElementById(targetId);
        
        // If section exists, scroll to it
        if (section) {
            const headerOffset = 80;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            closeMobileMenu();
            return;
        }
        
        // If we get here and we're on home2, try the original ID as fallback
        if (currentPage === 'home2') {
            const fallbackSection = document.getElementById(id);
            if (fallbackSection) {
                const headerOffset = 80;
                const elementPosition = fallbackSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                closeMobileMenu();
                return;
            }
        }
        
        // If section doesn't exist, show 404
        showPage('error');
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        navMenu.classList.remove('active');
        if (mobileMenuBtn) {
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    }
    
    // Logo click handler
    function handleLogoClick(e) {
        e.preventDefault();
        initScreen.classList.add('show');
        
        setTimeout(() => {
            initScreen.classList.remove('show');
            showPage('home');
        }, 1500);
    }
    
    // Add logo click handlers
    if (logo) logo.addEventListener('click', handleLogoClick);
    if (footerLogo) footerLogo.addEventListener('click', handleLogoClick);
    authLogos.forEach(logo => logo.addEventListener('click', handleLogoClick));
    
    // Page navigation clicks (for login, signup, home pages)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) {
                showPage(page);
            }
        });
    });
    
    // Dropdown items (HOME 2 only)
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });
    
    // Scroll link clicks - FIXED to work on ALL pages
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            scrollToSection(href);
        });
    });
    
    // Trusted links - show 404 page
    trustedLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showPage('error');
        });
    });
    
    // Footer legal links - show 404 page
    if (termsLinkFooter) {
        termsLinkFooter.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showPage('error');
        });
    }
    
    if (privacyLinkFooter) {
        privacyLinkFooter.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showPage('error');
        });
    }
    
    // Forgot password link
    if (termsLink) {
        termsLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Terms and conditions would open here. (Demo mode)');
        });
    }
    
    if (privacyLink) {
        privacyLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Privacy policy would open here. (Demo mode)');
        });
    }
    
    // Social media links show 404 page
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showPage('error');
        });
    });
    
    // Form Validation Helper
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            setTimeout(() => {
                errorElement.textContent = '';
            }, 3000);
        }
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Contact Form 1
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const name = document.getElementById('contactName');
            const email = document.getElementById('contactEmail');
            const subject = document.getElementById('contactSubject');
            const message = document.getElementById('contactMessage');
            
            if (!name.value.trim()) {
                showError('contactNameError', 'NAME IS REQUIRED');
                name.classList.add('error');
                isValid = false;
                setTimeout(() => name.classList.remove('error'), 3000);
            }
            
            if (!email.value.trim()) {
                showError('contactEmailError', 'EMAIL IS REQUIRED');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            } else if (!validateEmail(email.value)) {
                showError('contactEmailError', 'INVALID EMAIL');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            }
            
            if (!subject.value.trim()) {
                showError('contactSubjectError', 'SUBJECT IS REQUIRED');
                subject.classList.add('error');
                isValid = false;
                setTimeout(() => subject.classList.remove('error'), 3000);
            }
            
            if (!message.value.trim()) {
                showError('contactMessageError', 'MESSAGE IS REQUIRED');
                message.classList.add('error');
                isValid = false;
                setTimeout(() => message.classList.remove('error'), 3000);
            }
            
            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SENDING...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    contactForm.reset();
                    
                    const successMsg = document.getElementById('contactSuccess');
                    successMsg.classList.add('show');
                    
                    setTimeout(() => {
                        successMsg.classList.remove('show');
                    }, 3000);
                }, 1500);
            }
        });
    }
    
    // Contact Form 2
    if (contactForm2) {
        contactForm2.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const name = document.getElementById('contactName2');
            const email = document.getElementById('contactEmail2');
            const subject = document.getElementById('contactSubject2');
            const message = document.getElementById('contactMessage2');
            
            if (!name.value.trim()) {
                showError('contactNameError2', 'NAME IS REQUIRED');
                name.classList.add('error');
                isValid = false;
                setTimeout(() => name.classList.remove('error'), 3000);
            }
            
            if (!email.value.trim()) {
                showError('contactEmailError2', 'EMAIL IS REQUIRED');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            } else if (!validateEmail(email.value)) {
                showError('contactEmailError2', 'INVALID EMAIL');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            }
            
            if (!subject.value.trim()) {
                showError('contactSubjectError2', 'SUBJECT IS REQUIRED');
                subject.classList.add('error');
                isValid = false;
                setTimeout(() => subject.classList.remove('error'), 3000);
            }
            
            if (!message.value.trim()) {
                showError('contactMessageError2', 'MESSAGE IS REQUIRED');
                message.classList.add('error');
                isValid = false;
                setTimeout(() => message.classList.remove('error'), 3000);
            }
            
            if (isValid) {
                const submitBtn = contactForm2.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SENDING...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    contactForm2.reset();
                    
                    const successMsg = document.getElementById('contactSuccess2');
                    successMsg.classList.add('show');
                    
                    setTimeout(() => {
                        successMsg.classList.remove('show');
                    }, 3000);
                }, 1500);
            }
        });
    }
    
    // Login Form
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const email = document.getElementById('loginEmail');
            const password = document.getElementById('loginPassword');
            
            if (!email.value.trim()) {
                showError('loginEmailError', 'EMAIL IS REQUIRED');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            } else if (!validateEmail(email.value)) {
                showError('loginEmailError', 'INVALID EMAIL');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            }
            
            if (!password.value.trim()) {
                showError('loginPasswordError', 'PASSWORD IS REQUIRED');
                password.classList.add('error');
                isValid = false;
                setTimeout(() => password.classList.remove('error'), 3000);
            } else if (password.value.length < 6) {
                showError('loginPasswordError', 'MIN 6 CHARACTERS');
                password.classList.add('error');
                isValid = false;
                setTimeout(() => password.classList.remove('error'), 3000);
            }
            
            if (isValid) {
                const submitBtn = loginForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> LOGGING IN...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    loginForm.reset();
                    
                    const successMsg = document.getElementById('loginSuccess');
                    successMsg.textContent = 'LOGIN SUCCESSFUL! REDIRECTING...';
                    successMsg.classList.add('show');
                    
                    setTimeout(() => {
                        successMsg.classList.remove('show');
                        showPage('home');
                    }, 1500);
                }, 1500);
            }
        });
    }
    
    // Signup Form
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const name = document.getElementById('signupName');
            const email = document.getElementById('signupEmail');
            const password = document.getElementById('signupPassword');
            const confirmPassword = document.getElementById('confirmPassword');
            const terms = document.getElementById('termsCheckbox');
            
            if (!name.value.trim()) {
                showError('signupNameError', 'NAME IS REQUIRED');
                name.classList.add('error');
                isValid = false;
                setTimeout(() => name.classList.remove('error'), 3000);
            }
            
            if (!email.value.trim()) {
                showError('signupEmailError', 'EMAIL IS REQUIRED');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            } else if (!validateEmail(email.value)) {
                showError('signupEmailError', 'INVALID EMAIL');
                email.classList.add('error');
                isValid = false;
                setTimeout(() => email.classList.remove('error'), 3000);
            }
            
            if (!password.value.trim()) {
                showError('signupPasswordError', 'PASSWORD IS REQUIRED');
                password.classList.add('error');
                isValid = false;
                setTimeout(() => password.classList.remove('error'), 3000);
            } else if (password.value.length < 6) {
                showError('signupPasswordError', 'MIN 6 CHARACTERS');
                password.classList.add('error');
                isValid = false;
                setTimeout(() => password.classList.remove('error'), 3000);
            }
            
            if (!confirmPassword.value.trim()) {
                showError('confirmPasswordError', 'CONFIRM PASSWORD');
                confirmPassword.classList.add('error');
                isValid = false;
                setTimeout(() => confirmPassword.classList.remove('error'), 3000);
            } else if (password.value !== confirmPassword.value) {
                showError('confirmPasswordError', 'PASSWORDS DO NOT MATCH');
                confirmPassword.classList.add('error');
                isValid = false;
                setTimeout(() => confirmPassword.classList.remove('error'), 3000);
            }
            
            if (!terms.checked) {
                showError('termsError', 'ACCEPT TERMS');
                isValid = false;
            }
            
            if (isValid) {
                const submitBtn = signupForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> CREATING ACCOUNT...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    signupForm.reset();
                    
                    const successMsg = document.getElementById('signupSuccess');
                    successMsg.textContent = 'ACCOUNT CREATED! REDIRECTING...';
                    successMsg.classList.add('show');
                    
                    setTimeout(() => {
                        successMsg.classList.remove('show');
                        showPage('home');
                    }, 1500);
                }, 1500);
            }
        });
    }
    
    // Newsletter Form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('newsletterEmail');
            
            if (!email.value.trim() || !validateEmail(email.value)) {
                showError('newsletterError', 'VALID EMAIL REQUIRED');
                email.classList.add('error');
                setTimeout(() => email.classList.remove('error'), 3000);
                return;
            }
            
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'SUBSCRIBING...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                newsletterForm.reset();
                
                const successMsg = document.getElementById('newsletterSuccess');
                successMsg.classList.add('show');
                
                setTimeout(() => {
                    successMsg.classList.remove('show');
                }, 3000);
            }, 1500);
        });
    }
    
    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                this.setAttribute('aria-expanded', 'true');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                this.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    // Close mobile menu on click outside
    document.addEventListener('click', function(e) {
        if (!mobileMenuBtn?.contains(e.target) && !navMenu?.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Handle browser back/forward
    window.addEventListener('popstate', function() {
        const hash = window.location.hash.substring(1) || 'home';
        showPage(hash);
    });
    
    // Update active nav link
    function updateActiveNavLink() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Highlight current page in dropdown
        if (currentPage === 'home' || currentPage === 'home2') {
            document.querySelector('.dropdown-toggle').classList.add('active');
        }
    }
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Highlight active section for scroll links
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.scroll-link').forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href').replace('#', '');
                    
                    // Smart matching for current page
                    if (currentPage === 'home2') {
                        if (href === sectionId || href + '2' === sectionId) {
                            link.classList.add('active');
                        }
                    } else {
                        if (href === sectionId || href === sectionId.replace('2', '')) {
                            link.classList.add('active');
                        }
                    }
                });
            }
        });
    });
    
    // Counter animation
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            const suffix = target === 98 ? '%' : '+';
            
            const updateCounter = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + suffix;
                    clearInterval(updateCounter);
                } else {
                    counter.textContent = Math.floor(current) + suffix;
                }
            }, 20);
        });
    }
    
    // Scroll animations
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-card, .animate-float-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }
    
    // Initial page load
    const initialHash = window.location.hash.substring(1) || 'home';
    showPage(initialHash);
});
// ── HEADER SCROLL ──
window.addEventListener('scroll', () => {
  document.querySelector('header')?.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── SERVICE CARD NUMBERS ──
document.querySelectorAll('.service-card').forEach((el, i) => {
  el.setAttribute('data-num', String(i + 1).padStart(2, '0'));
});

// ── SCROLL REVEAL (staggered) ──
(function() {
  const targets = document.querySelectorAll(
    '.service-card, .project-card, .dashboard-card, .solution-card, ' +
    '.testimonial-card, .metric-card, .contact-card, .about-feature, ' +
    '.partner-item, .animate-on-scroll'
  );
  targets.forEach((el, i) => {
    if (!el.classList.contains('animate-on-scroll')) {
      const delay = (i % 4) * 90;
      el.style.cssText += `opacity:0;transform:translateY(22px);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms,transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
    }
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });
  targets.forEach(el => io.observe(el));
})();

// ── PROGRESS BARS ──
(function() {
  const bars = document.querySelectorAll('.progress-fill');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.style.width;
        e.target.style.width = '0';
        requestAnimationFrame(() => setTimeout(() => { e.target.style.width = w; }, 60));
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => io.observe(b));
})();

// ── STAT COUNTER ──
(function() {
  const nums = document.querySelectorAll('.stat-number[data-target]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      let cur = 0;
      const step = target / 60;
      const t = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = Math.round(cur) + (el.dataset.suffix || '');
        if (cur >= target) clearInterval(t);
      }, 18);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => io.observe(n));
})();
