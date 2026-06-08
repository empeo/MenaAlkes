document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. PRELOADER & TERMINAL BOOT SEQUENCE
    // ==========================================
    const terminal = document.getElementById('terminal-boot');
    const progressBar = document.getElementById('preloader-bar');
    const progressText = document.getElementById('preloader-text');
    const progressPercent = document.getElementById('preloader-percentage');
    const preloader = document.getElementById('preloader');

    const bootLines = [
        { text: 'SYSTEM: Initializing workspace environment...', type: 'info', delay: 100 },
        { text: 'EELU_DB: Connecting academic registry database (ICT_2025)...', type: 'info', delay: 200 },
        { text: 'EELU_DB: Records retrieved. GPA: B+, Grad Project: Grade A.', type: 'success', delay: 150 },
        { text: 'NTI_AI: Loading NLP pipeline & travel optimization parameters...', type: 'info', delay: 200 },
        { text: 'NTI_AI: NLP weights loaded successfully (Visita Trip Advisor).', type: 'success', delay: 100 },
        { text: 'RM_AI: Initiating neural models (Rowad Misr 6-Month Academy)...', type: 'info', delay: 150 },
        { text: 'CX_GLO: Syncing customer journey endpoints & Qmatic systems...', type: 'info', delay: 250 },
        { text: 'CX_GLO: 1-Year Full-Time Software Engineering active link.', type: 'success', delay: 100 },
        { text: 'SEC_CORE: Booting Next Era Cyber Security firewall layers...', type: 'warn', delay: 200 },
        { text: 'SEC_CORE: Network protocol active (Status: Secure).', type: 'success', delay: 150 },
        { text: 'BOOT: Establishing core visual representation interface...', type: 'info', delay: 100 },
        { text: 'BOOT: All systems nominal. Loading profile interface.', type: 'success', delay: 150 }
    ];

    let currentLineIndex = 0;
    let loadedPercent = 0;

    function addTerminalLine(line) {
        const lineEl = document.createElement('div');
        lineEl.className = `terminal-line ${line.type}`;
        lineEl.textContent = `> ${line.text}`;
        terminal.appendChild(lineEl);
        terminal.scrollTop = terminal.scrollHeight;
    }

    function runBootSequence() {
        if (currentLineIndex < bootLines.length) {
            const line = bootLines[currentLineIndex];
            addTerminalLine(line);
            
            // Calculate progress percentage
            loadedPercent = Math.min(Math.floor((currentLineIndex / (bootLines.length - 1)) * 100), 100);
            progressBar.style.width = `${loadedPercent}%`;
            progressPercent.textContent = `${loadedPercent}%`;
            progressText.textContent = line.text.toUpperCase().substring(0, 30) + '...';

            currentLineIndex++;
            setTimeout(runBootSequence, line.delay);
        } else {
            // Finish loader
            progressBar.style.width = '100%';
            progressPercent.textContent = '100%';
            progressText.textContent = 'SYSTEM ACTIVE.';
            
            setTimeout(() => {
                preloader.classList.add('fade-out');
                document.body.classList.remove('loading');
                // Start typewriter on hero section
                setTimeout(startTypewriter, 500);
            }, 600);
        }
    }

    // Run loader
    runBootSequence();


    // ==========================================
    // 2. INTERACTIVE PARTICLES BACKGROUND
    // ==========================================
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    let particlesArray = [];
    let mouse = {
        x: null,
        y: null,
        radius: 120
    };

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            // Screen boundaries check
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Mouse interactives
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius + this.size) {
                if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                    this.x += 2;
                }
                if (mouse.x > this.x && this.x > this.size * 10) {
                    this.x -= 2;
                }
                if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                    this.y += 2;
                }
                if (mouse.y > this.y && this.y > this.size * 10) {
                    this.y -= 2;
                }
            }

            // Keep moving
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = Math.floor((canvas.width * canvas.height) / 14000);
        numberOfParticles = Math.min(numberOfParticles, 120); // Cap it for mobile speed
        
        for (let i = 0; i < numberOfParticles; i++) {
            let size = Math.random() * 2 + 1;
            let x = Math.random() * (canvas.width - size * 2) + size;
            let y = Math.random() * (canvas.height - size * 2) + size;
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            // Mixed colors: neon cyan or purple
            let color = Math.random() > 0.5 ? 'rgba(0, 242, 254, 0.4)' : 'rgba(157, 78, 221, 0.4)';
            
            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    function connectParticles() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    opacityValue = 1 - (distance / 120);
                    ctx.strokeStyle = `rgba(157, 78, 221, ${opacityValue * 0.15})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    }

    // Launch Particles
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
    animateParticles();


    // ==========================================
    // 3. TYPEWRITER EFFECT
    // ==========================================
    const typedTextSpan = document.getElementById('typed-text');
    const phrases = [
        'AI & Machine Learning Developer',
        'Cyber Security Researcher',
        'Tech Support Engineer',
        'Academic Mathematics & Physics Instructor'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 70;

    function startTypewriter() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 30; // speed up deleting
        } else {
            typedTextSpan.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 70; // normal typing
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400; // pause before typing next
        }

        setTimeout(startTypewriter, typingSpeed);
    }


    // ==========================================
    // 4. INTERSECTION OBSERVER (FADE IN/OUT + SHADOWS)
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Remove class when out of screen, allowing fade out and repeat entry animations
                entry.target.classList.remove('active');
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));


    // ==========================================
    // 5. VISITA INTERACTIVE WIDGET SIMULATION
    // ==========================================
    const budgetSlider = document.getElementById('budget-slider');
    const budgetDisplay = document.getElementById('budget-display');
    const btnSimulate = document.getElementById('btn-simulate');
    const tripTheme = document.getElementById('trip-theme');
    const carMode = document.getElementById('car-mode');
    
    const placeholder = document.getElementById('results-placeholder');
    const resultsPanel = document.getElementById('results-content');
    
    const resDestination = document.getElementById('res-destination');
    const resHotel = document.getElementById('res-hotel');
    const resCar = document.getElementById('res-car');
    const resSpend = document.getElementById('res-spend');

    // Update Slider UI
    budgetSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        budgetDisplay.textContent = val.toLocaleString() + ' EGP';
    });

    // Run Trip Simulation Logic
    btnSimulate.addEventListener('click', () => {
        const budget = parseInt(budgetSlider.value);
        const theme = tripTheme.value;
        const car = carMode.value;

        // Visual simulation loader
        btnSimulate.disabled = true;
        btnSimulate.innerHTML = `<span class="sec-status-dot"></span> CALCULATING TRIP ROUTE...`;
        placeholder.style.display = 'block';
        placeholder.textContent = '>> RUNNING AI HEURISTICS AND COST CALCULATION...';
        resultsPanel.style.display = 'none';

        setTimeout(() => {
            let destination = '';
            let hotel = '';
            let carResult = '';
            let finalSpend = 0;

            // Allocation algorithms based on inputs
            if (theme === 'historical') {
                if (budget < 15000) {
                    destination = 'Fayoum Oasis & Pyramids';
                    hotel = 'Fayoum Lake House (Budget-friendly)';
                } else if (budget < 30000) {
                    destination = 'Luxor Temples Tour';
                    hotel = 'Lotus Luxor Hotel (4-Star)';
                } else {
                    destination = 'Luxor & Aswan Nile Cruise';
                    hotel = 'Sofitel Winter Palace (5-Star Luxury)';
                }
            } else if (theme === 'coastal') {
                if (budget < 15000) {
                    destination = 'Dahab Camp & Coast';
                    hotel = 'Bedouin Moon Hotel (Cozy Coastal)';
                } else if (budget < 30000) {
                    destination = 'Sharm El Sheikh Resort';
                    hotel = 'Albatros Palace Resort (4-Star Family)';
                } else {
                    destination = 'El Gouna Private Bay';
                    hotel = 'The Steigenberger Golf Resort (5-Star)';
                }
            } else { // adventure
                if (budget < 15000) {
                    destination = 'Bahariya White Desert Camping';
                    hotel = 'Eco-Lodge & Sahara Tent (Camping)';
                } else if (budget < 30000) {
                    destination = 'Siwa Oasis Expedition';
                    hotel = 'Taziry Ecolodge (Siwa Clay Cabin)';
                } else {
                    destination = 'Marsa Alam Deep Sea Diving';
                    hotel = 'Brayka Bay Resort (Sea View)';
                }
            }

            // Transport calculations
            if (car === 'sedan') {
                carResult = 'Toyota Corolla Rental (Active)';
                finalSpend += Math.floor(budget * 0.15);
            } else if (car === 'suv') {
                carResult = 'Jeep Grand Cherokee (4x4 Active)';
                finalSpend += Math.floor(budget * 0.28);
            } else {
                carResult = 'Nile Railway / Local Transit';
                finalSpend += 800; // minimal transit cost
            }

            // Add hotel cost representation
            let hotelCost = Math.floor(budget * 0.5);
            finalSpend += hotelCost;
            let pocketMoney = budget - finalSpend;

            // Display results
            resDestination.textContent = destination;
            resHotel.textContent = hotel;
            resCar.textContent = carResult;
            resSpend.textContent = `${finalSpend.toLocaleString()} EGP (Pocket Cash: ${pocketMoney.toLocaleString()} EGP)`;

            // Reveal UI
            placeholder.style.display = 'none';
            resultsPanel.style.display = 'flex';
            
            btnSimulate.disabled = false;
            btnSimulate.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                RUN VISITA AI ENGINE
            `;
        }, 1200);
    });


    // ==========================================
    // 6. SCROLL NAV EFFECT & MENU TOGGLE
    // ==========================================
    const navbar = document.querySelector('.navbar');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navAnchorLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link dynamic tracking
        let scrollPosition = window.scrollY + 100;
        document.querySelectorAll('section').forEach(section => {
            if (scrollPosition >= section.offsetTop && scrollPosition < (section.offsetTop + section.offsetHeight)) {
                navAnchorLinks.forEach(link => {
                    link.classList.remove('active');
                    if (section.getAttribute('id') === link.getAttribute('href').substring(1)) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navAnchorLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Scroll-to-Top Button
    const btnScrollTop = document.getElementById('scroll-to-top');
    btnScrollTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });




    // ==========================================
    // 8. SPACE FLIGHT HYPERSPACE TRANSITION
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;
            
            // Build space flight URL with query parameters
            const url = `space.html?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&subject=${encodeURIComponent(subject)}&message=${encodeURIComponent(message)}`;
            
            // Open space shuttle transmission in a new tab
            window.open(url, '_blank');
            
            // Reset contact form fields
            contactForm.reset();
        });
    }

});
