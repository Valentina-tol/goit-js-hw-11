import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';
const form = document.querySelector('.form');
const button = form.querySelector('button');
function notify(message) {
  iziToast.error({ message, position: 'topRight' });
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const query = form.elements['search-text'].value.trim();
  if (button.disabled) return;
  if (!query) {
    notify('Please enter a search term.');
    return;
  }
  clearGallery();
  showLoader();
  button.disabled = true;
  getImagesByQuery(query)
    .then(({ hits }) => {
      if (!hits.length) {
        notify(
          'Sorry, there are no images matching your search query. Please try again!'
        );
        return;
      }
      try {
        createGallery(hits);
      } catch {
        notify('Unable to display the gallery.');
      }
    })
    .catch(error => {
      notify(
        error.message === 'Missing Pixabay key'
          ? 'Pixabay API key is missing.'
          : error.message
      );
    })
    .finally(() => {
      hideLoader();
      button.disabled = false;
    });
});
