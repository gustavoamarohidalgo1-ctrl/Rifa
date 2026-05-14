import { Component } from '@angular/core';

@Component({
  selector: 'app-how-to',
  templateUrl: './how-to.html',
  styleUrl: './how-to.css',
})
export class HowToComponent {
  steps = [
    { num: 1, title: '📲 Escríbenos por WhatsApp', desc: 'Envía un mensaje indicando cuántos números deseas separar. Te atenderemos con mucho cariño.' },
    { num: 2, title: '💳 Realiza tu Pago', desc: 'Puedes pagar por Yape, Plin o transferencia bancaria. Cada número cuesta solo S/ 10.' },
    { num: 3, title: '🎟️ Recibe tu Número', desc: 'Una vez confirmado tu pago, recibirás tu número asignado con tu comprobante.' },
    { num: 4, title: '📺 Mira el Sorteo EN VIVO', desc: 'El Viernes 05 de Junio a las 7:00 PM se realizará el sorteo en vivo. ¡No te lo pierdas!' },
  ];
}
