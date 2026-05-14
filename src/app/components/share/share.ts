import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-share',
  templateUrl: './share.html',
  styleUrl: './share.css',
})
export class ShareComponent {
  copyLabel = signal('📋 Copiar Enlace');

  shareWhatsApp() {
    const text = '🎟️ ¡Participa en la Gran Rifa Pro Salud! 10 premios increíbles por solo S/10. Tu apoyo hace la diferencia. ❤️🙏';
    window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n\n' + window.location.href)}`, '_blank');
  }

  shareFacebook() {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
  }

  shareTikTok() {
    const text = '🎟️ ¡Participa en la Gran Rifa Pro Salud! 10 premios por solo S/10 ❤️🙏';
    window.open(`https://www.tiktok.com/share?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(text)}`, '_blank');
  }

  copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      this.copyLabel.set('✅ ¡Enlace Copiado!');
      setTimeout(() => this.copyLabel.set('📋 Copiar Enlace'), 2000);
    });
  }
}
