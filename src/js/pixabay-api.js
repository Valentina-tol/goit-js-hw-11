import axios from 'axios';

export function getImagesByQuery(query) {
  return axios
    .get('https://pixabay.com/api/', {
      adapter: 'fetch',
      fetchOptions: { referrerPolicy: 'no-referrer' },
      params: {
        key: import.meta.env.VITE_PIXABAY_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
      timeout: 15000,
    })
    .then(({ data }) => {
      if (!Array.isArray(data?.hits)) {
        throw new Error('Unexpected Pixabay response.');
      }
      return data;
    });
}
