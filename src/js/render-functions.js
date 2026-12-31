import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';
const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({ selector: '.glightbox', loop: true });
export function createGallery(images) {
  const fragment = document.createDocumentFragment();
  images.forEach(
    ({
      webformatURL,
      largeImageURL,
      tags,
      likes,
      views,
      comments,
      downloads,
    }) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'glightbox';
      link.href = largeImageURL;
      link.dataset.type = 'image';
      const image = document.createElement('img');
      image.src = webformatURL;
      image.alt = tags;
      link.setAttribute('data-description', tags);
      link.append(image);
      const stats = document.createElement('dl');
      Object.entries({
        Likes: likes,
        Views: views,
        Comments: comments,
        Downloads: downloads,
      }).forEach(([name, value]) => {
        const group = document.createElement('div');
        const label = document.createElement('dt');
        const count = document.createElement('dd');
        label.textContent = name;
        count.textContent = value;
        group.append(label, count);
        stats.append(group);
      });
      item.append(link, stats);
      fragment.append(item);
    }
  );
  gallery.append(fragment);
  lightbox.reload();
}
export function clearGallery() {
  gallery.replaceChildren();
}
export function showLoader() {
  loader.classList.add('is-visible');
}
export function hideLoader() {
  loader.classList.remove('is-visible');
}
