/**
 * MINI-PLAYER FLUTUANTE - FT.GRAFIIA
 * Atmosfera Sonora: Sade Adu & Chill Vibe
 * O iframe é criado uma única vez por página e nunca é destruído ao fechar o painel.
 */

(function() {
    'use strict';

    var player = document.getElementById('musicPlayer');
    var panel = document.getElementById('musicPanel');
    var toggle = document.getElementById('musicToggle');
    var icon = document.getElementById('musicIcon');
    var iframe = document.getElementById('spotifyEmbed');
    var status = document.getElementById('spotifyStatus');
    var isOpen = false;
    var spotifyLoaded = false;

    if (!player || !panel || !toggle || !iframe) return;

    var spotifySrc = 'https://open.spotify.com/embed/playlist/541hBdK4wuDCZvyr797UFe?utm_source=generator&theme=0';

    function setPlayerState(open) {
        isOpen = open;
        panel.classList.toggle('open', isOpen);
        toggle.classList.toggle('active', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        panel.setAttribute('aria-hidden', String(!isOpen));

        if (icon) icon.className = isOpen ? 'bi bi-x-lg' : 'bi bi-music-note-beamed';
    }

    function loadSpotifyOnce() {
        if (spotifyLoaded || !iframe) return;

        // Aguarda o painel ficar visível antes do primeiro request no mobile.
        window.requestAnimationFrame(function() {
            if (spotifyLoaded) return;
            iframe.src = iframe.dataset.src || spotifySrc;
            spotifyLoaded = true;
            iframe.classList.add('is-loading');
            if (status) status.textContent = 'Carregando a vibe…';
        });
    }

    iframe.addEventListener('load', function() {
        iframe.classList.remove('is-loading');
        if (status) status.textContent = 'Player pronto — toque em play';
    });

    window.togglePlayer = function() {
        setPlayerState(!isOpen);
        if (isOpen) loadSpotifyOnce();
    };

    // O HTML não usa mais onclick inline: um único listener evita duplo toggle no toque.
    toggle.addEventListener('click', function(event) {
        event.preventDefault();
        window.togglePlayer();
    });

    // Fechar apenas quando o toque for fora do widget; tocar no iframe não fecha o player.
    document.addEventListener('pointerdown', function(event) {
        if (isOpen && !player.contains(event.target)) setPlayerState(false);
    }, { passive: true });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && isOpen) {
            setPlayerState(false);
            toggle.focus();
        }
    });

    setPlayerState(false);
})();
