document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const navList = document.querySelector('.header-list');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navList.classList.toggle('active');
  });
});