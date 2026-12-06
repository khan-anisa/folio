const imageDialog = document.querySelector(".see-image-dialog");
const dialogImage = imageDialog.querySelector(".see-image-dialog-image");
const dialogCaption = imageDialog.querySelector(".see-image-dialog-caption");

document.querySelectorAll(".see-expandable-image").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (typeof imageDialog.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const image = link.querySelector("img");
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    const caption = link.querySelector(".see-expandable-image-caption") || link.closest("figure").querySelector("figcaption");
    dialogCaption.textContent = caption.textContent;
    imageDialog.showModal();
  });
});
