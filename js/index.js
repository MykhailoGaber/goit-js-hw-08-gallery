import { galleryItems } from "./app.js";

const photosList = document.querySelector(".js-gallery");
const photosMarkup = galleryItems
  .map(
    (photo) => `
    <li class="gallery__item">
  <a
    class="gallery__link"
    href="${photo.original}"
  >
    <img
      class="gallery__image"
      src="${photo.preview}"
      data-source="${photo.original}"
      alt="${photo.description}"
    />
  </a>
</li>
`,
  )
  .join("");

if (photosList) {
  photosList.innerHTML = photosMarkup;
}

const modalWindow = document.querySelector(".js-lightbox");
const modalImage = document.querySelector(".lightbox__image");
const modalButtonClose = document.querySelector(".lightbox__button");
const modalLightbox = document.querySelector(".lightbox__overlay");

const handleGetPicture = (event) => {
  event.preventDefault();
  const target = event.target;

  if (!target.closest(".gallery__item")) {
    return;
  }
  // console.dir(target);
  // console.dir(target.dataset);

  const bigPictureUrl = target.dataset.source;
  const bigPictureAlt = target.alt;

  modalWindow.classList.add("is-open");
  // console.dir(modalImage);
  modalImage.src = bigPictureUrl;
  modalImage.alt = bigPictureAlt;
};

photosList.addEventListener("click", handleGetPicture);

const removeModal = () => {
  modalImage.alt = "";
  modalImage.src = "";
  modalWindow.classList.remove("is-open");
};

const handleModalClose = (event) => {
  const target = event.target;
  if (target !== modalButtonClose && target !== modalLightbox) {
    return;
  }
  removeModal();
};

modalWindow.addEventListener("click", handleModalClose);

const handleModalKeyClose = (event) => {
  // console.log(event.key);
  if (event.key !== "Escape") {
    return;
  }
  removeModal();
};

window.addEventListener("keydown", handleModalKeyClose);
