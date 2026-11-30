const archivedWork = document.querySelector('.archived-work');
const explore = document.querySelector('.explore');

explore?.addEventListener('click', (event) => {
  event.preventDefault();
  archivedWork?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
