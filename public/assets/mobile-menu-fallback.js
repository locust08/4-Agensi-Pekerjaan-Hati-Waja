(function () {
  const openMenu = (button, menu, trigger = button) => {
    button.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-expanded', 'true');
    menu.style.setProperty('visibility', 'visible', 'important');
    menu.style.setProperty('opacity', '1', 'important');
    menu.style.setProperty('display', 'flex', 'important');
    menu.style.setProperty('height', 'auto', 'important');
    menu.style.setProperty('max-height', 'calc(100vh - 89px)', 'important');
    menu.style.setProperty('padding', '24px 16px', 'important');
    menu.style.setProperty('overflow-y', 'auto', 'important');
    menu.style.setProperty('z-index', '9999', 'important');
  };

  const closeMenu = (button, menu, trigger = button) => {
    button.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-expanded', 'false');
    menu.style.removeProperty('visibility');
    menu.style.removeProperty('opacity');
    menu.style.removeProperty('display');
    menu.style.removeProperty('height');
    menu.style.removeProperty('max-height');
    menu.style.removeProperty('padding');
    menu.style.removeProperty('overflow-y');
    menu.style.removeProperty('z-index');
  };

  const findMenu = (document) =>
    document.querySelector('.block-header-layout-mobile__dropdown') ||
    [...document.querySelectorAll('.block-header__nav')]
      .find((nav) => nav.textContent.trim());

  const syncMenu = (iframeWindow, iframeDocument, button, trigger = button) => {
    const menu = findMenu(iframeDocument);
    if (!menu) return;

    if (trigger.getAttribute('aria-expanded') === 'true') openMenu(button, menu, trigger);
    else closeMenu(button, menu, trigger);
  };

  const syncSoon = (iframeWindow, iframeDocument, button, trigger = button, forceOpen) => {
    [80, 250, 600].forEach((delay) => {
      iframeWindow.setTimeout(() => {
        if (typeof forceOpen === 'boolean') {
          const menu = findMenu(iframeDocument);
          if (!menu) return;
          if (forceOpen) openMenu(button, menu, trigger);
          else closeMenu(button, menu, trigger);
          return;
        }

        syncMenu(iframeWindow, iframeDocument, button, trigger);
      }, delay);
    });
  };

  const getTriggerParts = (target) => {
    const trigger = target.closest?.('[data-codex-menu-trigger], .burger.block-header__hamburger-menu, .block-header__hamburger-menu');
    if (!trigger) return null;
    const button = trigger.matches?.('.block-header__hamburger-menu')
      ? trigger
      : trigger.querySelector?.('.block-header__hamburger-menu');
    if (!button) return null;
    return { trigger, button };
  };

  window.setupCodexMobileMenuFallback = (iframeWindow, iframeDocument) => {
    if (!iframeWindow || !iframeDocument) return;

    if (!iframeDocument.documentElement.dataset.codexMenuDocumentFallback) {
      iframeDocument.documentElement.dataset.codexMenuDocumentFallback = 'true';
      iframeDocument.addEventListener('click', (event) => {
        const parts = getTriggerParts(event.target);
        if (!parts) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const menu = findMenu(iframeDocument);
        const isOpen = !!menu && (
          parts.trigger.getAttribute('aria-expanded') === 'true' ||
          iframeWindow.getComputedStyle(menu).visibility === 'visible'
        );
        syncSoon(iframeWindow, iframeDocument, parts.button, parts.trigger, !isOpen);
      }, true);
    }

    const bind = () => {
      iframeDocument
        .querySelectorAll('.burger.block-header__hamburger-menu, .block-header__hamburger-menu')
        .forEach((originalButton) => {
          if (originalButton.closest('[data-codex-menu-trigger]')) return;

          const trigger = iframeDocument.createElement('span');
          const button = originalButton.cloneNode(true);
          trigger.dataset.codexMenuTrigger = 'true';
          trigger.setAttribute('role', 'button');
          trigger.setAttribute('tabindex', '0');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.setAttribute('title', originalButton.getAttribute('title') || 'Menu');
          trigger.style.setProperty('display', 'inline-flex');
          trigger.style.setProperty('align-items', 'center');
          trigger.style.setProperty('justify-content', 'center');
          trigger.style.setProperty('cursor', 'pointer');
          button.style.setProperty('pointer-events', 'none', 'important');
          button.dataset.codexMenuButtonClean = 'true';
          trigger.appendChild(button);
          originalButton.parentNode?.replaceChild(trigger, originalButton);

          if (button.dataset.codexMenuFallback) return;
          button.dataset.codexMenuFallback = 'true';
          button.setAttribute('aria-expanded', 'false');

          trigger.addEventListener('keydown', (event) => {
            if (!['Enter', ' '].includes(event.key)) return;
            event.preventDefault();
            const menu = findMenu(iframeDocument);
            const isOpen = !!menu && iframeWindow.getComputedStyle(menu).visibility === 'visible';
            syncSoon(iframeWindow, iframeDocument, button, trigger, !isOpen);
          });
        });
    };

    bind();
    new iframeWindow.MutationObserver(bind).observe(iframeDocument.documentElement, {
      childList: true,
      subtree: true,
    });
  };
})();
