const dialog = document.querySelector(".visionneuse-photo");
const lightboxImage = dialog?.querySelector("[data-photo-image]");
const lightboxCaption = dialog?.querySelector("[data-photo-caption]");
const previousButton = dialog?.querySelector("[data-photo-previous]");
const nextButton = dialog?.querySelector("[data-photo-next]");
const closeButton = dialog?.querySelector("[data-photo-close]");
const photoTriggers = Array.from(document.querySelectorAll("[data-photo-src]"));

if (
  !(dialog instanceof HTMLDialogElement)
  || !(lightboxImage instanceof HTMLImageElement)
  || !(lightboxCaption instanceof HTMLElement)
  || !(previousButton instanceof HTMLButtonElement)
  || !(nextButton instanceof HTMLButtonElement)
  || !(closeButton instanceof HTMLButtonElement)
  || photoTriggers.length === 0
) {
  throw new Error("La visionneuse de photos est incomplète.");
}

let currentPhotoIndex = 0;

function showPhoto(index) {
  currentPhotoIndex = (index + photoTriggers.length) % photoTriggers.length;
  const trigger = photoTriggers[currentPhotoIndex];
  const heroCaption = trigger.closest(".fiche-hero-figure")?.querySelector("figcaption")?.textContent.trim();

  lightboxImage.src = trigger.dataset.photoSrc;
  lightboxImage.alt = trigger.dataset.photoAlt || "";
  lightboxCaption.textContent = heroCaption || "";
  lightboxCaption.hidden = !heroCaption;
}

photoTriggers.forEach((trigger, index) => {
  trigger.addEventListener("click", () => {
    showPhoto(index);
    dialog.showModal();
  });
});

previousButton.addEventListener("click", () => showPhoto(currentPhotoIndex - 1));
nextButton.addEventListener("click", () => showPhoto(currentPhotoIndex + 1));
closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    dialog.close();
  }
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
