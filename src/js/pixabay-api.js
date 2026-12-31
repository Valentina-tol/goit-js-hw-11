import axios from 'axios';

export function getImagesByQuery(query) {
  return axios
    .get('https://pixabay.com/api/', {
      adapter: 'fetch',
      fetchOptions: { referrerPolicy: 'no-referrer' },
      params: {
        key: '59502374-d8c902b7abf35802e95920ab7',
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
