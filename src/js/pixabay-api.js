import axios from 'axios';
const key = import.meta.env.VITE_PIXABAY_KEY;
export function getImagesByQuery(query) {
  if (!key) return Promise.reject(new Error('Missing Pixabay key'));
  return axios
    .get('https://pixabay.com/api/', {
      params: {
        key,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
      timeout: 15000,
    })
    .then(response => response.data);
}
