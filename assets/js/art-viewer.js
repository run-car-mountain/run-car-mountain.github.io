(() => {
    const viewer = document.querySelector('.art-viewer');
    const trigger = document.querySelector('.frame-link');
    if (!trigger || !viewer || typeof viewer.showModal !== 'function') return;

    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const artwork = viewer.querySelector('img');
        if (!artwork.hasAttribute('src')) artwork.src = artwork.dataset.src;
        viewer.showModal();
    });

    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
})();
