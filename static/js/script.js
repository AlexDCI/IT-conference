// ./js/script.js
// Mobile menu functionality with full accessibility support
document.addEventListener('DOMContentLoaded', function () {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  // Проверка, что элементы существуют
  if (!mobileMenuBtn || !mobileMenu || !mobileMenuClose) return;

  // Установка начальных ARIA-атрибутов
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');

  // Функция открытия меню
  function openMobileMenu() {
    mobileMenu.classList.add('active');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Переносим фокус на первое ссылку в меню
    if (mobileLinks.length > 0) {
      mobileLinks[0].focus();
    }
  }

  // Функция закрытия меню
  function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    mobileMenuBtn.focus(); // Возвращаем фокус на кнопку меню
  }

  // Открытие по клику на кнопку
  mobileMenuBtn.addEventListener('click', function () {
    if (mobileMenu.classList.contains('active')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Закрытие по клику на крестик
  mobileMenuClose.addEventListener('click', closeMobileMenu);

  // Закрытие по клику на ссылку
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Закрытие по нажатию Esc
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  // Дополнительно: закрытие при клике вне меню (по желанию)
  mobileMenu.addEventListener('click', function (e) {
    if (e.target === mobileMenu) {
      closeMobileMenu();
    }
  });
});