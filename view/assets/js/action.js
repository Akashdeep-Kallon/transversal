$(document).ready(function () {

    /* ══════════════════════════════════════════
       Gestión de cookies con localStorage (jQuery)
    ══════════════════════════════════════════ */

    var COOKIE_KEY = 'cookiesAccepted';
    var $banner = $('#cookieBanner');

    /**
     * Aplica el estado visual según si el usuario ha aceptado
     * o rechazado las cookies.
     * @param {string} status  'accepted' | 'rejected' | null
     */
    function applyCookieState(status) {
        if (status === 'accepted' || status === 'rejected') {
            // Ocultar el banner si ya se tomó una decisión
            $banner.removeClass('cookie-banner--visible').attr('aria-hidden', 'true');
        } else {
            // Estado inicial: mostrar el banner
            $banner.addClass('cookie-banner--visible').attr('aria-hidden', 'false');
        }
    }

    // ── Comprueba el estado guardado en localStorage al cargar la página ──
    var savedStatus = localStorage.getItem(COOKIE_KEY);
    applyCookieState(savedStatus);

    // ── El usuario ACEPTA las cookies ──
    $('#cookieAccept').on('click', function () {
        localStorage.setItem(COOKIE_KEY, 'accepted');
        applyCookieState('accepted');
    });

    // ── El usuario RECHAZA las cookies ──
    $('#cookieReject').on('click', function () {
        localStorage.setItem(COOKIE_KEY, 'rejected');
        applyCookieState('rejected');
    });

    /* ══════════════════════════════════════════
       Menú lateral desplegable (jQuery)
    ══════════════════════════════════════════ */
    var $menuBtn = $('#menuBtn');
    var $menuSidebar = $('#menuSidebar');
    var $menuOverlay = $('#menuOverlay');

    function openMenu() {
        $menuSidebar.addClass('is-open').attr('aria-hidden', 'false');
        $menuOverlay.addClass('is-open');
        $menuBtn.attr('aria-expanded', 'true');
        $('body').css('overflow', 'hidden');
    }

    function closeMenu() {
        $menuSidebar.removeClass('is-open').attr('aria-hidden', 'true');
        $menuOverlay.removeClass('is-open');
        $menuBtn.attr('aria-expanded', 'false');
        $('body').css('overflow', '');
    }

    $menuBtn.on('click', function () {
        if ($menuSidebar.hasClass('is-open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    $menuOverlay.on('click', closeMenu);

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
    });

});