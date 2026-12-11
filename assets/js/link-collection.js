(() => {
    const collection = document.querySelector('.link-collection');
    const navigation = collection?.querySelector('.link-collection__nav');
    if (!navigation) return;

    const details = navigation.querySelector('details');
    const desktop = window.matchMedia('(min-width: 900px)');
    const normalize = text => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
    const sections = [];
    for (const link of navigation.querySelectorAll('a[href^="#"]')) {
        const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        const group = heading?.closest('.resource-group');
        if (!group) continue;

        const entries = Array.from(group.querySelectorAll('.resource'), element => ({
            element,
            text: normalize([heading.textContent, ...Array.from(element.children, child => child.textContent)].join(' '))
        }));
        const count = document.createElement('span');
        count.className = 'link-collection__topic-count';
        count.setAttribute('aria-hidden', 'true');
        count.textContent = entries.length;
        link.append(count);
        sections.push({link, heading, group, entries, count});
    }
    if (!sections.length) return;

    let visibleSections = sections;
    let scheduled = false;
    const updateCurrentCategory = () => {
        scheduled = false;
        const offset = (parseFloat(getComputedStyle(sections[0].heading).scrollMarginTop) || 0)
            + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
        let current = visibleSections[0];
        for (const section of visibleSections) {
            if (section.heading.getBoundingClientRect().top > offset + 2) break;
            current = section;
        }
        // A short final section may never reach the top of the viewport.
        if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
            current = visibleSections[visibleSections.length - 1];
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
    const search = collection.querySelector('.link-collection__search');
    const query = search.querySelector('input');
    const status = search.querySelector('output');
    const topicCount = navigation.querySelector('.link-collection__count');
    const empty = collection.querySelector('.link-collection__empty');
    const total = sections.reduce((sum, section) => sum + section.entries.length, 0);
    const filter = () => {
        const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
        let matches = 0;
        visibleSections = [];
        for (const section of sections) {
            let count = 0;
            for (const entry of section.entries) {
                const match = terms.every(term => entry.text.includes(term));
                entry.element.hidden = !match;
                if (match) count++;
            }
            section.group.hidden = count === 0;
            section.link.parentElement.hidden = count === 0;
            section.count.textContent = count;
            if (count) visibleSections.push(section);
            matches += count;
        }
        status.textContent = terms.length ? `${matches} of ${total} resources` : `${total} resources`;
        topicCount.textContent = `${visibleSections.length} ${visibleSections.length === 1 ? 'topic' : 'topics'}`;
        navigation.hidden = !matches;
        empty.hidden = !!matches;
        scheduleUpdate();
    };
    query.addEventListener('input', filter);
    empty.querySelector('button').addEventListener('click', () => {
        query.value = '';
        filter();
        query.focus();
    });
    filter();
    search.hidden = false;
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
