for (const image of document.querySelectorAll(".asset > img")) {
  const showImage = () => {
    image.parentElement.classList.add("has-image");
    image.hidden = false;
  };

  if (image.complete) {
    if (image.naturalWidth > 0) {
      showImage();
    }
  } else {
    image.addEventListener("load", showImage, { once: true });
  }
}
