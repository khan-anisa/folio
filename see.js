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

  document.querySelectorAll(".see-video-frame").forEach((video) => {
    const frame = video.querySelector("iframe");
    const poster = video.querySelector(".see-video-poster");
    const image = poster.querySelector("img");

    if (image) {
      image.addEventListener("error", () => { image.hidden = true; });
      if (image.complete && !image.naturalWidth) image.hidden = true;
    }

    poster.hidden = false;
    if (video.classList.contains("see-audio-frame")) video.classList.add("is-ready");
    frame.tabIndex = -1;
    poster.addEventListener("click", () => {
      const url = new URL(frame.src);
      url.searchParams.set("autoplay", "1");
      frame.src = url.toString();
      poster.hidden = true;
      video.classList.remove("is-ready");
      frame.removeAttribute("tabindex");
      frame.focus();
    });
  });
});
