import { BaseEntityView } from "./BaseEntityView.js";

export class CategoriaView extends BaseEntityView {
  constructor(form, model, repository) {
    super(form, model, repository);
    this.fileInput = form.querySelector('input[type="file"]');
    this.miniatura = form.querySelector(".miniaturas");
    this.photos = [];

    this.fileInput?.addEventListener("change", () => {
      const files = [...(this.fileInput.files || [])]
        .filter((file) => file.type.startsWith("image/"));
      this.photos = files.map((file) => ({ name: file.name, file }));
      this.renderPhotos();
    });

    this.miniatura?.addEventListener("click", (event) => {
      const remove = event.target.closest("[data-photo-index]");
      if (!remove) return;
      this.photos.splice(Number(remove.dataset.photoIndex), 1);
      this.renderPhotos();
    });
  }

  resetPhoto() {
    this.photos;
    if (this.fileInput) this.fileInput.value = "";
    this.renderPhotos();
  }

  loadPhotos(photos) {
    this.photos = photos.map((photo) => ({ 
      name: photo.name,
      dataUrl: photo.dataUrl
    }));
    this.renderPhotos();
  }

  renderPhotos() {
    if (!this.miniatura) return;
    this.miniatura.replaceChildren();

    this.photos.forEach((photo, index) => {
      const card = document.createElement("div");
      const image = document.createElement("img");
      const remove = document.createElement("button");
      card.className = "miniatura";
      image.alt = photo.name;
      image.src = photo.dataUrl || URL.createObjectURL(photo.file);
      remove.type = "button";
      remove.dataset.photoIndex = String(index);
      remove.className = "miniatura-quitar";
      remove.setAttribute("aria-label", "Quitar " + photo.name);
      remove.textContent = "×";
      card.append(image, remove);
      this.miniatura.append(card);
    });
  }

}
