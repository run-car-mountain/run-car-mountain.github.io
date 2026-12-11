import { animateWindowSeat } from './window-seat.js';

(() => {
    const scene = document.querySelector('.cover-stage .window-seat');
    const motion = animateWindowSeat(scene);
    const viewer = document.querySelector('.art-viewer');
    if (!viewer || typeof viewer.showModal !== 'function') return;

    const title = viewer.querySelector('h2');
    const artwork = new Image();
    const expanded = document.createElement('div');
    expanded.className = 'window-seat';
    expanded.append(artwork);
    viewer.append(expanded);

    for (const trigger of document.querySelectorAll('.frame-link[data-title]')) {
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.addEventListener('click', event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            title.textContent = trigger.dataset.title;
            artwork.alt = trigger.dataset.alt;
            artwork.src = trigger.href;
            viewer.showModal();
            motion?.moveTo(expanded, viewer.querySelector('form'));
        });
    }

    viewer.addEventListener('close', () => {
        motion?.moveTo(scene, document.querySelector('.frame-link'));
    });

    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
})();
