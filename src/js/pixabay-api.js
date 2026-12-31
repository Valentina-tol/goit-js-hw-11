import axios from 'axios';
const key = (import.meta.env.VITE_PIXABAY_KEY || '')
  .trim()
  .replace(/^['"]|['"]$/g, '')
  .replace(/^(?:VITE_PIXABAY_KEY|key)\s*=\s*/i, '')
  .replace(/^['"]|['"]$/g, '')
  .trim();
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
    .then(({ data }) => {
      if (!Array.isArray(data?.hits)) throw new Error('Unexpected Pixabay response.');
      return data;
    })
    .catch(error => {
      const status = error.response?.status;
      let message = 'Unable to reach Pixabay. Check your connection.';
      if (status === 400 && /key/i.test(String(error.response.data))) {
        message = 'Pixabay rejected the API key. Please check the site configuration.';
      } else if (status === 429) {
        message = 'Pixabay request limit reached. Try again later.';
      } else if (status) {
        message = 'Pixabay request failed (HTTP ' + status + ').';
      } else if (error.code === 'ECONNABORTED') {
        message = 'Pixabay timed out. Please try again.';
      } else if (!error.isAxiosError) {
        message = 'Unexpected Pixabay response.';
      }
      return Promise.reject(new Error(message));
    });
}
