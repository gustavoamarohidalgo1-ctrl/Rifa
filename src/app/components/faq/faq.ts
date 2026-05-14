import { Component, signal } from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class FaqComponent {
  faqs: FaqItem[] = [
    { question: '¿Cuánto cuesta cada número?', answer: 'Cada número tiene un costo de S/ 10 soles. Puedes comprar la cantidad de números que desees para tener más oportunidades de ganar.' },
    { question: '¿Cómo puedo pagar?', answer: 'Puedes realizar tu pago por Yape, Plin o transferencia bancaria. Una vez que te comuniques por WhatsApp, te daremos todos los datos necesarios.' },
    { question: '¿Cuándo es el sorteo?', answer: 'El sorteo se realizará el Viernes 05 de Junio de 2026 a las 7:00 PM (hora de Lima). Se transmitirá en vivo para total transparencia.' },
    { question: '¿Cuántos premios hay?', answer: '¡Hay 10 premios increíbles! Incluyendo un celular, un full day para 2 personas, electrodomésticos y 3 premios sorpresa. Cada número tiene la oportunidad de ganar cualquiera de ellos.' },
    { question: '¿Puedo comprar más de un número?', answer: '¡Por supuesto! Puedes comprar todos los números que desees. Mientras más números tengas, más oportunidades tienes de ganar. 🎉' },
    { question: '¿Cómo sabré si gané?', answer: 'El sorteo será transmitido en vivo. Además, nos comunicaremos directamente con los ganadores vía WhatsApp para coordinar la entrega de sus premios.' },
    { question: '¿A dónde va el dinero recaudado?', answer: 'El 100% de los fondos recaudados se destina al tratamiento de salud de nuestra hermana. Todo es manejado con total transparencia por la comunidad de la iglesia.' },
  ];

  activeIndex = signal<number | null>(null);

  toggle(index: number) {
    this.activeIndex.update(current => current === index ? null : index);
  }
}
