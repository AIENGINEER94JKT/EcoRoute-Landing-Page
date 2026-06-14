document.addEventListener("DOMContentLoaded", () => {
    // Initialize all modular scripts
    if (typeof initUI === 'function') initUI();
    if (typeof initScrollAnimations === 'function') initScrollAnimations();
    if (typeof initThreeJSBackground === 'function') initThreeJSBackground();
});
