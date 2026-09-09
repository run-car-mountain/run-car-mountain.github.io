(() => {
    const collection = document.querySelector('.link-collection');
    const navigation = collection?.querySelector('.link-collection__nav');
    if (!navigation) return;

    const details = navigation.querySelector('details');
    const desktop = window.matchMedia('(min-width: 1200px)');
    const sections = Array.from(navigation.querySelectorAll('a[href^="#"]'))
        .map(link => ({link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))}))
        .filter(section => section.heading);
    if (!sections.length) return;

    let scheduled = false;
    const updateCurrentCategory = () => {
        scheduled = false;
        const offset = (parseFloat(getComputedStyle(sections[0].heading).scrollMarginTop) || 0)
            + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
        let current = sections[0];
        for (const section of sections) {
            if (section.heading.getBoundingClientRect().top > offset + 2) break;
            current = section;
        }
        // A short final section may never reach the top of the viewport.
        if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
            current = sections[sections.length - 1];
        }
        for (const section of sections) {
            if (section === current) section.link.setAttribute('aria-current', 'location');
            else section.link.removeAttribute('aria-current');
        }
    };
    const scheduleUpdate = () => {
        if (!scheduled) {
            scheduled = true;
            requestAnimationFrame(updateCurrentCategory);
        }
    };
    const syncLayout = () => {
        details.open = desktop.matches;
        scheduleUpdate();
    };

    details.addEventListener('toggle', () => {
        if (!desktop.matches && details.open && navigation.getBoundingClientRect().bottom > innerHeight - 12) {
            navigation.scrollIntoView({block: 'start', behavior: 'instant'});
        }
        scheduleUpdate();
    });

    // The site's header can become taller when its navigation wraps on mobile.
    const header = document.querySelector('.header');
    const measureHeader = () => {
        const pinned = header && ['sticky', 'fixed'].includes(getComputedStyle(header).position);
        const height = pinned ? Math.ceil(header.getBoundingClientRect().height) : 0;
        collection.style.setProperty('--collection-header-height', `${height}px`);
        scheduleUpdate();
    };
    if (header) new ResizeObserver(measureHeader).observe(header);
    measureHeader();

    // Handle these anchors before PaperMod's general smooth-scroll handler so
    // the mobile menu closes before the destination's position is measured.
    navigation.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        const section = sections.find(item => item.link === link);
        if (!section || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        event.stopPropagation();
        if (!desktop.matches) details.open = false;
        requestAnimationFrame(() => {
            section.heading.setAttribute('tabindex', '-1');
            section.heading.focus({preventScroll: true});
            section.heading.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
            });
            if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
            scheduleUpdate();
        });
    }, true);

    desktop.addEventListener('change', syncLayout);
    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('load', scheduleUpdate);
    syncLayout();
})();
