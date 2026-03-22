        // Loading Screen Simulation
        document.addEventListener('DOMContentLoaded', function() {
            const loadingScreen = document.getElementById('loadingScreen');
            const loadingProgress = document.getElementById('loadingProgress');
            
            // Simulate loading progress
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 100) progress = 100;
                loadingProgress.style.width = progress + '%';
                
                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        loadingScreen.style.opacity = '0';
                        setTimeout(() => {
                            loadingScreen.style.display = 'none';
                        }, 800);
                    }, 300);
                }
            }, 200);
            
            // Burger Menu Toggle
            const burger = document.querySelector('.burger');
            const navLinks = document.querySelector('.nav-links');
            const dropdowns = document.querySelectorAll('.dropdown');
            
            burger.addEventListener('click', () => {
                burger.classList.toggle('active');
                navLinks.classList.toggle('active');
                
                // Close all dropdowns when burger is toggled
                if (!navLinks.classList.contains('active')) {
                    dropdowns.forEach(dropdown => {
                        dropdown.classList.remove('active');
                    });
                }
            });
            
            // Dropdown toggle for mobile
            dropdowns.forEach(dropdown => {
                const link = dropdown.querySelector('a');
                
                link.addEventListener('click', (e) => {
                    if (window.innerWidth <= 992) {
                        e.preventDefault();
                        dropdown.classList.toggle('active');
                        
                        // Close other dropdowns
                        dropdowns.forEach(otherDropdown => {
                            if (otherDropdown !== dropdown) {
                                otherDropdown.classList.remove('active');
                            }
                        });
                    }
                });
            });
            
            // Close dropdowns when clicking outside
            document.addEventListener('click', (e) => {
                if (window.innerWidth > 992) return;
                
                const isClickInside = navLinks.contains(e.target) || burger.contains(e.target);
                if (!isClickInside && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    burger.classList.remove('active');
                    dropdowns.forEach(dropdown => {
                        dropdown.classList.remove('active');
                    });
                }
            });
            
            // Header scroll effect
            const header = document.querySelector('header');
            
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
            
            // Back to top button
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
            
            // Smooth scroll for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        if (navLinks.classList.contains('active')) {
                            navLinks.classList.remove('active');
                            burger.classList.remove('active');
                        }
                    }
                });
            });
            
            // Particle Canvas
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

                // Button parallax effect
                const solutionsBtn = document.getElementById('solutionsBtn');
                const contactBtn = document.getElementById('contactBtn');

                window.addEventListener('mousemove', e => {
                    const x = e.clientX / window.innerWidth;
                    const y = e.clientY / window.innerHeight;

                    // Enhanced parallax effect with rotation
                    solutionsBtn.style.transform = `
                        translate(${(x - 0.5) * 15}px, ${(y - 0.5) * 15}px)
                        rotate(${(x - 0.5) * 2}deg)
                    `;
                    contactBtn.style.transform = `
                        translate(${(0.5 - x) * 15}px, ${(0.5 - y) * 15}px)
                        rotate(${(0.5 - x) * 2}deg)
                    `;
                });
            })();
            
            // Video mute toggle (for browsers that require user interaction)
            const video = document.getElementById('bgVideo');
            
            document.addEventListener('click', function videoMuteHandler() {
                if (video.muted) {
                    video.muted = false;
                }
                document.removeEventListener('click', videoMuteHandler);
            }, { once: true });
            
            // Scroll reveal animation
            const scrollReveal = () => {
                const elements = document.querySelectorAll('section');
                
                elements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    
                    if (elementTop < windowHeight * 0.85) {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }
                });
            };
            
            // Initialize sections with hidden state
            document.querySelectorAll('section').forEach(section => {
                section.style.opacity = '0';
                section.style.transform = 'translateY(30px)';
                section.style.transition = 'all 0.6s ease-out';
            });
            
            window.addEventListener('scroll', scrollReveal);
            scrollReveal(); // Run once on load
        });