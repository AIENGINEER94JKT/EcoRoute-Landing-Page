function initScrollAnimations() {
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger Number Counters
                const counters = entry.target.querySelectorAll('.counter');
                if (counters.length > 0) {
                    counters.forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const duration = 2000; 
                        const step = target / (duration / 16); 
                        let current = 0;
                        
                        const updateCounter = () => {
                            current += step;
                            if (current < target) {
                                counter.innerText = Math.ceil(current).toLocaleString('en-US');
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.innerText = target.toLocaleString('en-US');
                            }
                        };
                        updateCounter();
                        counter.classList.remove('counter'); // Run once
                    });
                }

                // Trigger Efficiency Progress Bar
                const effBar = entry.target.querySelector('#eff-bar');
                if (effBar) {
                    setTimeout(() => { effBar.style.width = '98.2%'; }, 600);
                }
                
                // Trigger Workflow Line Animation
                if (entry.target.id === 'wf-container') {
                    const line = document.getElementById('wf-line');
                    const steps = document.querySelectorAll('.workflow-step');
                    if(line) line.style.width = '100%';
                    
                    steps.forEach((step, index) => {
                        setTimeout(() => {
                            step.classList.add('active');
                        }, index * 400); // Step delay logic
                    });
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
}
