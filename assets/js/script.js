'use strict';

// ========== Sidebar Toggle (Mobile) ==========
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

if (sidebarBtn) {
  sidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });
}

// ========== Page Navigation ==========
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

navigationLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const targetPage = link.textContent.trim();

    pages.forEach((page) => {
      if (page.dataset.page === targetPage) {
        page.classList.add('active');
      } else {
        page.classList.remove('active');
      }
    });

    navigationLinks.forEach((nav) => nav.classList.remove('active'));
    link.classList.add('active');

    window.scrollTo(0, 0);
  });
});

// ========== Project Filter ==========
const filterBtns = document.querySelectorAll('[data-filter-btn]');
const filterItems = document.querySelectorAll('[data-filter-item]');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filterValue = btn.textContent.trim();

    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    filterItems.forEach((item) => {
      if (filterValue === 'All' || item.dataset.category === filterValue) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  });
});
