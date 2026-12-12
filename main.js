// "Ask about him/her" carries the kitten into the form, and the concept form never submits.
const kittenField = document.getElementById('kitten-field');
document.querySelectorAll('[data-kitten]').forEach(link => {
  link.addEventListener('click', () => { kittenField.value = link.dataset.kitten; });
});

const form = document.querySelector('.enquiry');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.querySelector('.form-msg').textContent = 'Concept preview: nothing was sent. On the real site this goes straight to Inna.';
});
