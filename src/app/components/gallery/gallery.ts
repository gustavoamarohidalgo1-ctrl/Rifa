import { Component, signal } from '@angular/core';

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class GalleryComponent {
  lightboxOpen = signal(false);
  lightboxImage = signal<GalleryImage | null>(null);

  images: GalleryImage[] = [
    { src: 'img/gallery-1.png', alt: 'Comunidad de la iglesia', caption: 'Nuestra comunidad unida 💒' },
    { src: 'img/gallery-2.png', alt: 'Manos unidas', caption: 'Juntos por una causa 🤝' },
    { src: 'img/gallery-3.png', alt: 'Premios de la rifa', caption: 'Los premios te esperan 🎁' },
    { src: 'img/gallery-4.png', alt: 'Ganador feliz', caption: '¡Tú puedes ser el próximo! 🎉' },
  ];

  openLightbox(image: GalleryImage) {
    this.lightboxImage.set(image);
    this.lightboxOpen.set(true);
  }

  closeLightbox() {
    this.lightboxOpen.set(false);
    this.lightboxImage.set(null);
  }
}
