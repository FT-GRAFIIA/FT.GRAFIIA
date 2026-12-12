(function () {
    'use strict';

    var homeSection = document.getElementById('inicio');
    if (!homeSection) return;

    var messages = [
        'Mesmo depois do chão seco ou da queda, a vida sempre encontra um jeito de acender de novo.',
        'Renascer não é apagar o caminho — é descobrir que ainda há luz pronta para continuar.',
        'A esperança caminha devagar, mas nunca deixa de florescer onde insiste o amor.',
        'Toda noite guarda uma centelha quieta esperando o instante certo de brilhar.'
    ];

    var layer = document.createElement('div');
    layer.className = 'vagalume-layer';
    layer.setAttribute('aria-live', 'polite');

    var firefly = document.createElement('button');
    firefly.className = 'vagalume';
    firefly.type = 'button';
    firefly.setAttribute('aria-label', 'Encontrar uma mensagem de esperança');
    firefly.innerHTML = [
        '<svg viewBox="0 0 52 52" aria-hidden="true" focusable="false">',
        '<defs>',
        '<filter id="vagalume-glow" x="-200%" y="-200%" width="400%" height="400%">',
        '<feGaussianBlur stdDeviation="2.3" result="blur"></feGaussianBlur>',
        '<feMerge><feMergeNode in="blur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>',
        '</filter>',
        '</defs>',
        '<circle class="vagalume__halo" cx="26" cy="25" r="12" fill="rgba(208, 231, 112, .18)"></circle>',
        '<ellipse class="vagalume__wing" cx="20" cy="22" rx="10" ry="5.5" transform="rotate(-30 20 22)"></ellipse>',
        '<ellipse class="vagalume__wing" cx="32" cy="22" rx="10" ry="5.5" transform="rotate(30 32 22)"></ellipse>',
        '<ellipse class="vagalume__body" cx="26" cy="27" rx="4.5" ry="10" transform="rotate(24 26 27)"></ellipse>',
        '<circle class="vagalume__light" cx="29" cy="31" r="3.1"></circle>',
        '<path d="M24.5 18.5c-2.2-3.1-3.8-3.8-5.8-4.1M27.5 18.5c2.2-3.1 3.8-3.8 5.8-4.1" fill="none" stroke="rgba(227, 218, 157, .7)" stroke-width=".8" stroke-linecap="round"></path>',
        '</svg>'
    ].join('');

    var dialogShell = document.createElement('div');
    dialogShell.className = 'vagalume-dialog-shell';
    dialogShell.hidden = true;
    dialogShell.innerHTML = '<div class="vagalume-dialog" role="dialog" aria-modal="true" aria-label="Mensagem do vaga-lume"><button class="vagalume-dialog__close" type="button" aria-label="Fechar mensagem">&times;</button><p></p></div>';

    layer.appendChild(firefly);
    layer.appendChild(dialogShell);
    document.body.appendChild(layer);

    var dialog = dialogShell.querySelector('.vagalume-dialog');
    var closeButton = dialogShell.querySelector('.vagalume-dialog__close');
    var message = dialogShell.querySelector('p');
    var visible = false;
    var scheduled = null;
    var moveTimer = null;
    var lastMessage = -1;

    function isHomeVisible() {
        var bounds = homeSection.getBoundingClientRect();
        return bounds.bottom > 0 && bounds.top < window.innerHeight;
    }

    function randomMessage() {
        var next = Math.floor(Math.random() * messages.length);
        if (messages.length > 1 && next === lastMessage) next = (next + 1) % messages.length;
        lastMessage = next;
        return messages[next];
    }

    function placeFirefly() {
        var margin = 18;
        var maxX = Math.max(margin, window.innerWidth - 70);
        var maxY = Math.max(margin, window.innerHeight - 105);
        var x = margin + Math.random() * (maxX - margin);
        var y = 75 + Math.random() * Math.max(20, maxY - 75);
        firefly.style.left = Math.round(x) + 'px';
        firefly.style.top = Math.round(y) + 'px';
    }

    function hideFirefly() {
        visible = false;
        firefly.classList.remove('is-visible');
        if (moveTimer) window.clearTimeout(moveTimer);
        moveTimer = null;
        scheduleAppearance(14000 + Math.random() * 26000);
    }

    function moveFirefly() {
        if (!visible || !isHomeVisible()) return;
        placeFirefly();
        moveTimer = window.setTimeout(moveFirefly, 3600 + Math.random() * 2200);
    }

    function showFirefly() {
        scheduled = null;
        if (!isHomeVisible() || dialogShell.hidden === false) {
            scheduleAppearance(6000);
            return;
        }
        visible = true;
        placeFirefly();
        window.requestAnimationFrame(function () {
            firefly.classList.add('is-visible');
            moveTimer = window.setTimeout(moveFirefly, 3400);
        });
        window.setTimeout(function () {
            if (visible) hideFirefly();
        }, 7600);
    }

    function scheduleAppearance(delay) {
        if (scheduled) window.clearTimeout(scheduled);
        scheduled = window.setTimeout(showFirefly, delay);
    }

    function openMessage() {
        if (!visible) return;
        if (moveTimer) window.clearTimeout(moveTimer);
        visible = false;
        firefly.classList.remove('is-visible');
        message.textContent = randomMessage();
        dialogShell.hidden = false;
        closeButton.focus();
    }

    function closeMessage() {
        dialogShell.hidden = true;
        scheduleAppearance(10000 + Math.random() * 18000);
    }

    firefly.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        openMessage();
    });

    closeButton.addEventListener('click', closeMessage);

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !dialogShell.hidden) closeMessage();
    });

    window.addEventListener('scroll', function () {
        if (!isHomeVisible() && visible) hideFirefly();
    }, { passive: true });

    window.addEventListener('resize', function () {
        if (visible) placeFirefly();
    }, { passive: true });

    scheduleAppearance(8000 + Math.random() * 9000);
})();
