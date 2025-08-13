// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('DOM loaded! Checking GSAP...');
    
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('❌ GSAP is not loaded! Please check the CDN link.');
        return;
    }
    
    console.log('✅ GSAP loaded successfully! Version:', gsap.version);
    
    // Check if elements exist
    const outerFrame = document.querySelector('.outer-frame');
    const middleFrame = document.querySelector('.middle-frame');
    const innerFrame = document.querySelector('.inner-frame');
    const productImage = document.querySelector('.product-image');
    const logoPlaceholder = document.querySelector('.logo-placeholder');
    const dots = document.querySelectorAll('.dot');
    
    console.log('Elements found:', {
        outerFrame: !!outerFrame,
        middleFrame: !!middleFrame,
        innerFrame: !!innerFrame,
        productImage: !!productImage,
        logoPlaceholder: !!logoPlaceholder,
        dots: dots.length
    });
    
    if (!outerFrame || !middleFrame || !innerFrame || !productImage || !logoPlaceholder) {
        console.error('❌ Some elements are missing!');
        return;
    }
    
    // Image array for different products
    const images = [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=800&fit=crop', // Nike Sneakers
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=800&fit=crop', // Black Nike Air Force
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=800&fit=crop'  // White Sneakers
    ];
    
    let currentImageIndex = 0;
    
    console.log('🎬 Starting GSAP animations...');
    
    // Start with all elements hidden (double-check)
    gsap.set(['.outer-frame', '.middle-frame', '.inner-frame', '.product-image', '.logo-placeholder'], {
        opacity: 0,
        scale: 0.8
    });
    
    console.log('🎭 Elements set to hidden state');
    
    // Initial animation sequence
    const tl = gsap.timeline({
        onStart: () => console.log('🚀 Animation timeline started!'),
        onComplete: () => console.log('✅ Entrance animation completed!')
    });
    
    // Animate outer frame first
    tl.to('.outer-frame', {
        duration: 1.5,
        opacity: 1,
        scale: 1,
        ease: 'power3.out',
        onStart: () => console.log('🎨 Animating outer frame...')
    })
    // Animate middle frame
    .to('.middle-frame', {
        duration: 1.2,
        opacity: 1,
        scale: 1,
        ease: 'power3.out',
        onStart: () => console.log('🎨 Animating middle frame...')
    }, '-=0.8')
    // Animate inner frame
    .to('.inner-frame', {
        duration: 1,
        opacity: 1,
        scale: 1,
        ease: 'power3.out',
        onStart: () => console.log('🎨 Animating inner frame...')
    }, '-=0.6')
    // Animate product image
    .to('.product-image', {
        duration: 0.8,
        opacity: 1,
        scale: 1,
        ease: 'power3.out',
        onStart: () => console.log('🎨 Animating product image...')
    }, '-=0.4')
    // Animate logo placeholder
    .to('.logo-placeholder', {
        duration: 0.6,
        opacity: 1,
        scale: 1,
        ease: 'back.out(1.7)',
        onStart: () => console.log('🎨 Animating logo...')
    }, '-=0.2');
    
    console.log('🎬 Adding continuous animations...');
    
    // Add floating animation to logo
    gsap.to('.logo-placeholder', {
        duration: 3,
        y: -10,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1
    });
    
    // Add subtle rotation to middle frame
    gsap.to('.middle-frame', {
        duration: 8,
        rotation: 1,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1
    });
    
    // Add gentle floating to outer frame
    gsap.to('.outer-frame', {
        duration: 4,
        y: -15,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1
    });
    
    // Add gradient animation to outer frame
    gsap.to('.outer-frame', {
        duration: 6,
        background: 'linear-gradient(90deg, rgba(138, 43, 226, 0.3) 0%, rgba(255, 20, 147, 0.3) 50%, rgba(255, 165, 0, 0.3) 100%)',
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1
    });
    
    // Fancy image transition effects
    function fancyImageTransition(index) {
        if (index === currentImageIndex) return;
        
        console.log('🎭 Starting fancy transition to image:', index);
        
        // Update active dot
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Create spectacular transition timeline
        const transitionTL = gsap.timeline({
            onComplete: () => console.log('✨ Fancy transition completed!')
        });
        
        // Phase 1: Create explosion effect
        transitionTL.to('.product-image', {
            duration: 0.3,
            scale: 1.2,
            rotation: 15,
            ease: 'power2.in'
        })
        .to('.product-image', {
            duration: 0.2,
            scale: 0.1,
            rotation: -45,
            opacity: 0,
            ease: 'power2.in'
        });
        
        // Phase 2: Add particle explosion
        createParticleExplosion();
        
        // Phase 3: Morph the frame
        transitionTL.to('.inner-frame', {
            duration: 0.4,
            scaleX: 0.1,
            scaleY: 1.2,
            rotation: 180,
            ease: 'power2.inOut'
        }, '-=0.2')
        .to('.middle-frame', {
            duration: 0.4,
            scale: 0.8,
            rotation: 90,
            ease: 'power2.inOut'
        }, '-=0.3')
        .to('.outer-frame', {
            duration: 0.4,
            scale: 1.1,
            rotation: -45,
            ease: 'power2.inOut'
        }, '-=0.4');
        
        // Phase 4: Change image and reverse morph
        transitionTL.call(() => {
            productImage.src = images[index];
        })
        .to('.outer-frame', {
            duration: 0.4,
            scale: 1,
            rotation: 0,
            ease: 'elastic.out(1, 0.5)'
        })
        .to('.middle-frame', {
            duration: 0.4,
            scale: 1,
            rotation: 0,
            ease: 'elastic.out(1, 0.5)'
        }, '-=0.2')
        .to('.inner-frame', {
            duration: 0.4,
            scaleX: 1,
            scaleY: 1,
            rotation: 0,
            ease: 'elastic.out(1, 0.5)'
        }, '-=0.2')
        .to('.product-image', {
            duration: 0.6,
            scale: 1,
            rotation: 0,
            opacity: 1,
            ease: 'back.out(1.7)'
        }, '-=0.1');
        
        // Phase 5: Add entrance sparkles
        createEntranceSparkles();
        
        // Phase 6: Rotate logo card 360 degrees
        gsap.to('.logo-placeholder', {
            duration: 0.8,
            rotation: 360,
            ease: 'power2.inOut',
            onComplete: () => {
                // Reset rotation to 0 for next animation
                gsap.set('.logo-placeholder', { rotation: 0 });
            }
        });
        
        currentImageIndex = index;
    }
    
    // Create particle explosion effect
    function createParticleExplosion() {
        const rect = productImage.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: ${Math.random() * 8 + 4}px;
                height: ${Math.random() * 8 + 4}px;
                background: ${['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 6)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                box-shadow: 0 0 10px currentColor;
            `;
            
            document.body.appendChild(particle);
            
            gsap.to(particle, {
                duration: 1.5,
                x: (Math.random() - 0.5) * 200,
                y: (Math.random() - 0.5) * 200,
                scale: 0,
                opacity: 0,
                rotation: Math.random() * 360,
                ease: 'power2.out',
                onComplete: () => {
                    document.body.removeChild(particle);
                }
            });
        }
    }
    
    // Create entrance sparkles
    function createEntranceSparkles() {
        const rect = productImage.getBoundingClientRect();
        
        for (let i = 0; i < 15; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.cssText = `
                position: fixed;
                width: 3px;
                height: 3px;
                background: white;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                box-shadow: 0 0 8px white;
            `;
            
            document.body.appendChild(sparkle);
            
            gsap.fromTo(sparkle, {
                scale: 0,
                opacity: 0
            }, {
                duration: 0.8,
                scale: 1,
                opacity: 1,
                y: -30,
                ease: 'power2.out',
                onComplete: () => {
                    gsap.to(sparkle, {
                        duration: 0.4,
                        scale: 0,
                        opacity: 0,
                        ease: 'power2.in',
                        onComplete: () => {
                            document.body.appendChild(sparkle);
                        }
                    });
                }
            });
        }
    }
    
    // Add click events to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => fancyImageTransition(index));
    });
    
    // Add hover effects to frames
    const frames = ['.outer-frame', '.middle-frame', '.inner-frame'];
    
    frames.forEach(frame => {
        const element = document.querySelector(frame);
        if (element) {
            element.addEventListener('mouseenter', function() {
                gsap.to(this, {
                    duration: 0.3,
                    scale: 1.02,
                    ease: 'power2.out'
                });
            });
            
            element.addEventListener('mouseleave', function() {
                gsap.to(this, {
                    duration: 0.3,
                    scale: 1,
                    ease: 'power2.out'
                });
            });
        }
    });
    
    // Add click effect to logo
    if (logoPlaceholder) {
        logoPlaceholder.addEventListener('click', function() {
            console.log('✨ Logo clicked! Adding sparkle effect...');
            gsap.to(this, {
                duration: 0.2,
                scale: 0.9,
                ease: 'power2.out',
                yoyo: true,
                repeat: 1
            });
            
            // Add sparkle effect
            createSparkle(this);
        });
    }
    
    // Sparkle effect function
    function createSparkle(element) {
        const rect = element.getBoundingClientRect();
        const sparkle = document.createElement('div');
        
        sparkle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
        `;
        
        document.body.appendChild(sparkle);
        
        gsap.to(sparkle, {
            duration: 1,
            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 100,
            opacity: 0,
            scale: 0,
            ease: 'power2.out',
            onComplete: () => {
                document.body.removeChild(sparkle);
            }
        });
    }
    
    // Auto-rotate images every 5 seconds with fancy transitions
    setInterval(() => {
        const nextIndex = (currentImageIndex + 1) % images.length;
        fancyImageTransition(nextIndex);
    }, 5000);
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            const prevIndex = (currentImageIndex - 1 + images.length) % images.length;
            fancyImageTransition(prevIndex);
        } else if (e.key === 'ArrowRight') {
            const nextIndex = (currentImageIndex + 1) % images.length;
            fancyImageTransition(nextIndex);
        }
    });
    
    // Add touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                const nextIndex = (currentImageIndex + 1) % images.length;
                fancyImageTransition(nextIndex);
            } else {
                // Swipe right - previous image
                const prevIndex = (currentImageIndex - 1 + images.length) % images.length;
                fancyImageTransition(prevIndex);
            }
        }
    }
    
    console.log('🎉 GSAP Image Showcase loaded successfully!');
    console.log('Features: Layered frames, FANCY transitions, auto-rotation, touch support');
    console.log('🎮 Controls: Click dots, arrow keys, swipe on mobile');
    console.log('✨ Fancy Effects: 3D rotations, morphing, particles, sparkles!');
});
