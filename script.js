document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Animations with IntersectionObserver
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => observer.observe(el));
    
    // 2. Copy Color Hex to Clipboard
    const colorCards = document.querySelectorAll('.color-card');
    
    colorCards.forEach(card => {
        card.addEventListener('click', () => {
            const hex = card.getAttribute('data-color');
            const copyHint = card.querySelector('.copy-hint');
            
            navigator.clipboard.writeText(hex).then(() => {
                const originalText = copyHint.textContent;
                copyHint.textContent = '¡Copiado!';
                copyHint.style.color = 'var(--brand-secondary)';
                
                setTimeout(() => {
                    copyHint.textContent = originalText;
                    copyHint.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Error copying text: ', err);
            });
        });
    });

    // 3. Smooth scrolling for nav links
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

    // 4. Copy URL logic for Logo cards
    const btnCopyUrls = document.querySelectorAll('.btn-copy-url');
    
    btnCopyUrls.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const url = btn.getAttribute('data-url');
            
            navigator.clipboard.writeText(url).then(() => {
                const originalText = btn.textContent;
                btn.textContent = '¡Copiado!';
                btn.style.color = 'var(--brand-secondary)';
                btn.style.borderColor = 'var(--brand-secondary)';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.color = '';
                    btn.style.borderColor = '';
                }, 2000);
            }).catch(err => {
                console.error('Error copying text: ', err);
            });
        });
    });
});
