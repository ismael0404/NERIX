// Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Burger Menu Toggle
        const burger = document.querySelector('.burger');
        const navLinks = document.querySelector('.nav-links');
        const dropdowns = document.querySelectorAll('.dropdown');
        
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Toggle body scroll when menu is open
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 992) {
                    burger.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });
        
        // Dropdown toggle for mobile
        dropdowns.forEach(dropdown => {
            const link = dropdown.querySelector('a');
            
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                }
            });
        });

        // Back to Top Button
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Parallax effect for hero background
        const heroBg = document.getElementById('heroBg');
        
        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            // Apply parallax effect to background
            heroBg.style.transform = `translate(${x * 20 - 10}px, ${y * 20 - 10}px) scale(1.05)`;
        });

        // Create floating particles
        const particlesContainer = document.getElementById('particles');
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random properties
            const size = Math.random() * 10 + 5;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = Math.random() * 20 + 10;
            const opacity = Math.random() * 0.5 + 0.1;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.opacity = opacity;
            
            // Random color based on theme
            const hue = Math.random() * 60 + 180; // Blue-green range
            particle.style.background = `hsla(${hue}, 80%, 60%, ${opacity})`;
            
            particlesContainer.appendChild(particle);
        }

        // Clipboard.js for copy buttons
        new ClipboardJS('.copy-button');

        // Show tooltip when copying
        document.querySelectorAll('.copy-button').forEach(button => {
            button.addEventListener('click', function() {
                const tooltip = this.querySelector('.tooltiptext');
                tooltip.textContent = 'Copié !';
                
                // Reset tooltip after 2 seconds
                setTimeout(() => {
                    tooltip.textContent = 'Copier';
                }, 2000);
            });
        });

        // FAQ Accordion
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        });

        // Form submission
        const contactForm = document.getElementById('nerixContactForm');
        const submitButton = document.getElementById('submitButton');
        const buttonText = document.getElementById('buttonText');
        const buttonLoading = document.getElementById('buttonLoading');
        const formMessage = document.getElementById('formMessage');
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            buttonText.style.display = 'none';
            buttonLoading.style.display = 'inline';
            submitButton.disabled = true;
            
            // Simulate form submission (replace with actual AJAX call)
            setTimeout(() => {
                // Hide loading state
                buttonText.style.display = 'inline';
                buttonLoading.style.display = 'none';
                submitButton.disabled = false;
                
                // Show success message
                formMessage.textContent = 'Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
                formMessage.className = 'form-message success';
                
                // Reset form
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }, 1500);
        });

        // Intersection Observer for animations
        const animateOnScroll = function() {
            const elements = document.querySelectorAll('.section-header, .info-item, .social-item, .faq-item, .careers-content');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1
            });
            
            elements.forEach(el => {
                observer.observe(el);
            });
        };

        // Initialize animations when page loads
        window.addEventListener('DOMContentLoaded', () => {
            animateOnScroll();
        });

        // Particle canvas effect
        (() => {
            const canvas = document.getElementById('particle-canvas');
            const ctx = canvas.getContext('2d');

            let width, height;
            function resize() {
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = width * devicePixelRatio;
                canvas.height = height * devicePixelRatio;
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.scale(devicePixelRatio, devicePixelRatio);
            }
            window.addEventListener('resize', resize);
            resize();

            // Enhanced Parameters
            const PARTICLE_COUNT = 60;
            const MAX_DISTANCE = 150;
            const PARTICLE_RADIUS_MIN = 4;
            const PARTICLE_RADIUS_MAX = 7;
            const REPULSION_RADIUS = 180;
            const REPULSION_FORCE = 0.15;

            // Particle class
            class Particle {
                constructor() {
                    this.x = Math.random() * width;
                    this.y = Math.random() * height;
                    this.radius = Math.random() * (PARTICLE_RADIUS_MAX - PARTICLE_RADIUS_MIN) + PARTICLE_RADIUS_MIN;
                    this.vx = (Math.random() - 0.5) * 0.5;
                    this.vy = (Math.random() - 0.5) * 0.5;
                    this.opacity = Math.random() * 0.5 + 0.3;
                    this.colorAngle = Math.random() * 360;
                }

                update(mouse) {
                    // Color cycling effect
                    this.colorAngle = (this.colorAngle + 0.2) % 360;
                    
                    // Mouse repulsion
                    if (mouse.active) {
                        let dx = this.x - mouse.x;
                        let dy = this.y - mouse.y;
                        let dist = Math.sqrt(dx * dx + dy * dy);
                        
                        if (dist < REPULSION_RADIUS) {
                            let force = (REPULSION_RADIUS - dist) / REPULSION_RADIUS * REPULSION_FORCE;
                            this.vx += (dx / dist) * force;
                            this.vy += (dy / dist) * force;
                            
                            // Increase opacity when near mouse
                            this.opacity = Math.min(0.8, this.opacity + 0.01);
                        } else {
                            // Slowly return to normal opacity
                            this.opacity = Math.max(0.3, this.opacity - 0.005);
                        }
                    }

                    // Update position
                    this.x += this.vx;
                    this.y += this.vy;

                    // Boundary checks with bounce
                    if (this.x < this.radius) { 
                        this.x = this.radius; 
                        this.vx *= -0.7; 
                    } else if (this.x > width - this.radius) { 
                        this.x = width - this.radius; 
                        this.vx *= -0.7; 
                    }

                    if (this.y < this.radius) { 
                        this.y = this.radius; 
                        this.vy *= -0.7; 
                    } else if (this.y > height - this.radius) { 
                        this.y = height - this.radius; 
                        this.vy *= -0.7; 
                    }

                    // Apply friction
                    this.vx *= 1;
                    this.vy *= 0.98;
                }

                draw(ctx) {
                    // HSL color with hue cycling
                    const hue = (this.colorAngle + 180) % 360;
                    const color1 = `hsla(${hue}, 80%, 60%, ${this.opacity})`;
                    const color2 = `hsla(${(hue + 60) % 360}, 80%, 60%, ${this.opacity * 0.5})`;
                    
                    ctx.beginPath();
                    const gradient = ctx.createRadialGradient(
                        this.x, this.y, this.radius * 0.3, 
                        this.x, this.y, this.radius
                    );
                    gradient.addColorStop(0, color1);
                    gradient.addColorStop(1, color2);
                    
                    ctx.fillStyle = gradient;
                    ctx.shadowColor = `hsla(${hue}, 80%, 60%, 0.4)`;
                    ctx.shadowBlur = 8;
                    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            }

            // Create particles
            let particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push(new Particle());
            }

            // Mouse tracking
            const mouse = {x: 0, y: 0, active: false};
            window.addEventListener('mousemove', e => {
                mouse.x = e.clientX;
                mouse.y = e.clientY;
                mouse.active = true;
            });
            
            window.addEventListener('mouseout', () => {
                mouse.active = false;
            });

            // Animation loop
            function animate() {
                ctx.clearRect(0, 0, width, height);

                // Update and draw particles
                for (let p of particles) {
                    p.update(mouse);
                    p.draw(ctx);
                }

                // Draw connections between particles
                for (let i = 0; i < PARTICLE_COUNT; i++) {
                    for (let j = i + 1; j < PARTICLE_COUNT; j++) {
                        const p1 = particles[i];
                        const p2 = particles[j];
                        const dx = p1.x - p2.x;
                        const dy = p1.y - p2.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < MAX_DISTANCE) {
                            const alpha = 1 - dist / MAX_DISTANCE;
                            const hue = (p1.colorAngle + p2.colorAngle) / 2;
                            ctx.strokeStyle = `hsla(${hue}, 70%, 60%, ${alpha * 0.3})`;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(p1.x, p1.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.stroke();
                        }
                    }
                }

                requestAnimationFrame(animate);
            }
            animate();
        })();