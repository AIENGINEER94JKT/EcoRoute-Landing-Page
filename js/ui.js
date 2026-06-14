function initUI() {
    // 1. Loading Screen
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => { loader.style.display = 'none'; }, 500);
        }
    }, 1500); // 1.5 seconds loading state

    // 2. Sticky Navbar Logic
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
                navbar.classList.remove('glass');
            } else {
                navbar.classList.remove('scrolled');
                navbar.classList.add('glass');
            }
        });
    }
}
