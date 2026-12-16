const photos = [...document.querySelectorAll(".photo")];
const filters = [...document.querySelectorAll(".filter")];
const dialog = document.querySelector("#lightbox");
const largeImage = document.querySelector("#largeImage");
const caption = document.querySelector("#caption");
let visible = photos;
let current = 0;

function applyFilter(category) {
  visible = photos.filter(photo => category === "all" || photo.dataset.category === category);
  photos.forEach(photo => { photo.hidden = !visible.includes(photo); });
  filters.forEach(button => button.classList.toggle("active", button.dataset.filter === category));
}
function show(index) {
  current = (index + visible.length) % visible.length;
  const photo = visible[current];
  largeImage.src = photo.dataset.file;
  largeImage.alt = photo.querySelector("img").alt;
  caption.textContent = photo.dataset.title;
}
photos.forEach(photo => photo.addEventListener("click", () => {
  show(visible.indexOf(photo));
  dialog.showModal();
}));
filters.forEach(button => button.addEventListener("click", () => applyFilter(button.dataset.filter)));
document.querySelector(".close").addEventListener("click", () => dialog.close());
document.querySelector(".prev").addEventListener("click", () => show(current - 1));
document.querySelector(".next").addEventListener("click", () => show(current + 1));
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.addEventListener("keydown", event => {
  if (!dialog.open) return;
  if (event.key === "ArrowRight") show(current + 1);
  if (event.key === "ArrowLeft") show(current - 1);
});
