const openBtn = document.querySelector('.btn-open');
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.modal__close');

openBtn.onclick = () => modal.classList.add('active');
closeBtn.onclick = () => modal.classList.remove('active');

modal.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal__overlay')) {
    modal.classList.remove('active');
  }
});