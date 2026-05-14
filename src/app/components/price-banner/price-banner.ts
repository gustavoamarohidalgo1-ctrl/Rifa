import { Component } from '@angular/core';

@Component({
  selector: 'app-price-banner',
  templateUrl: './price-banner.html',
  styleUrl: './price-banner.css',
})
export class PriceBannerComponent {
  scrollToNumbers() {
    document.getElementById('numeros')?.scrollIntoView({ behavior: 'smooth' });
  }
}
