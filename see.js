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

document.querySelectorAll(".see-video-frame").forEach((video) => {
  const frame = video.querySelector("iframe");
  const poster = video.querySelector(".see-video-poster");
  const image = poster.querySelector("img");

  if (image) {
    image.addEventListener("error", () => { image.hidden = true; });
    if (image.complete && !image.naturalWidth) image.hidden = true;
  }

  poster.hidden = false;
  frame.tabIndex = -1;
  poster.addEventListener("click", () => {
    const url = new URL(frame.src);
    url.searchParams.set("autoplay", "1");
    frame.src = url.toString();
    poster.hidden = true;
    frame.removeAttribute("tabindex");
    frame.focus();
  });
});

document.querySelectorAll(".see-audio-player").forEach((player) => {
  const audio = player.querySelector("audio");
  const controls = player.querySelector(".see-audio-controls");
  const play = controls.querySelector('[data-action="play"]');
  const mute = controls.querySelector('[data-action="mute"]');
  const down = controls.querySelector('[data-action="down"]');
  const up = controls.querySelector('[data-action="up"]');
  const output = controls.querySelector("output");
  const error = player.querySelector(".see-audio-error");
  const label = audio.getAttribute("aria-label");

  const updatePlayback = () => {
    play.setAttribute("aria-label", `${audio.paused ? "Play" : "Pause"} ${label}`);
    play.querySelector("span").textContent = audio.paused ? "▶" : "❚❚";
  };
  const updateVolume = () => {
    mute.setAttribute("aria-pressed", String(audio.muted));
    mute.setAttribute("aria-label", `${audio.muted ? "Unmute" : "Mute"} ${label}`);
    output.textContent = audio.muted ? "Muted" : `${Math.round(audio.volume * 100)}%`;
  };
  const changeVolume = (amount) => {
    audio.volume = Math.max(0, Math.min(1, Math.round((audio.volume + amount) * 10) / 10));
    audio.muted = false;
  };

  play.addEventListener("click", () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    error.hidden = true;
    audio.play().catch(() => { error.hidden = false; });
  });
  mute.addEventListener("click", () => { audio.muted = !audio.muted; });
  down.addEventListener("click", () => changeVolume(-0.1));
  up.addEventListener("click", () => changeVolume(0.1));
  audio.addEventListener("play", updatePlayback);
  audio.addEventListener("pause", updatePlayback);
  audio.addEventListener("volumechange", updateVolume);
  audio.addEventListener("error", () => { error.hidden = false; });
  updatePlayback();
  updateVolume();
  audio.hidden = true;
  controls.hidden = false;
});
