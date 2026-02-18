/* Obsidian Tint Co. — main.js */

/* Lucide icons — replace all <i data-lucide="..."> elements */
lucide.createIcons();

/* Footer — current year */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
