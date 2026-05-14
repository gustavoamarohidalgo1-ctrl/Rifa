import { Component } from '@angular/core';

interface Prize {
  number: number;
  name: string;
  emoji: string;
  description?: string;
  badge?: string;
  image: string;
  colorClass: string;
}

@Component({
  selector: 'app-prizes',
  templateUrl: './prizes.html',
  styleUrl: './prizes.css',
})
export class PrizesComponent {
  mainPrizes: Prize[] = [
    { number: 1, name: 'Celular', emoji: '📱', description: 'Smartphone de última generación', badge: '⭐ Premio Estrella', image: 'img/celular.png', colorClass: 'n1' },
    { number: 2, name: 'Full Day para 2 Personas', emoji: '🏖️', description: 'Paseo en Lima — Entrada + Almuerzo', badge: '🌴 Experiencia Única', image: 'img/fullday.png', colorClass: 'n2' },
    { number: 3, name: 'Arrocera', emoji: '🍚', description: 'Arrocera eléctrica de calidad', badge: '🏠 Para tu Hogar', image: 'img/arrocera.png', colorClass: 'n3' },
  ];

  secondaryPrizes: Prize[] = [
    { number: 4, name: 'Plancha', emoji: '👔', image: 'img/plancha.png', colorClass: '' },
    { number: 5, name: 'Licuadora', emoji: '🥤', image: 'img/licuadora.png', colorClass: '' },
    { number: 6, name: 'Cafetera', emoji: '☕', image: 'img/cafetera.png', colorClass: '' },
    { number: 7, name: 'Waflera', emoji: '🧇', image: 'img/waflera.png', colorClass: '' },
  ];

  surprisePrizes = [8, 9, 10];
}
