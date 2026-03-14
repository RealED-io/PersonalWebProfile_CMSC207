import * as timeService from './services/time.js';
import * as funFactService from './services/funfacts.js';

// Convenience helper methods/functions
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// For explicitness DOMContentLoaded event listener is added but redundant when index.js is type="module"
document.addEventListener('DOMContentLoaded', () => {

    $('#greeting').textContent = timeService.getGreeting();
    $('#year').textContent = timeService.getCurrentYear();

    const hamburger = $('#hamburger');
    const navLinks = $('#navLinks');

    // Handle menu
    function openMenu() {
        navLinks.classList.add('open');
        hamburger.textContent = '✕';
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navLinks.classList.remove('open');
        hamburger.textContent = '☰';
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        navLinks.classList.contains('open') ? closeMenu() : openMenu();
    });

    $$('.nav-link').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // Handle click outside for menu
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            closeMenu();
        }
    });

    // Handle funfacts
    const funFactEl = $('#funFact');

    $('#funFactBtn').addEventListener('click', () => {
        funFactEl.textContent = funFactService.getRandom();
        funFactEl.classList.add('show');
    });

    // Handle themes
    const themeToggle = $('#themeToggle');

    function applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            document.documentElement.removeAttribute('data-theme');
            themeToggle.textContent = '🌙';
        }
    }

    applyTheme(localStorage.getItem('theme') || 'light');

    themeToggle.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('theme', next);
    });
});