import { Component } from '@angular/core';

interface TrustBadge {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-trust-badges',
  templateUrl: './trust-badges.html',
  styleUrl: './trust-badges.css',
})
export class TrustBadgesComponent {
  badges: TrustBadge[] = [
    { icon: '🔴', title: 'Sorteo EN VIVO', description: 'Transmitido en vivo por redes sociales para total transparencia' },
    { icon: '🔒', title: '100% Seguro', description: 'Tu pago es seguro y recibes comprobante de tu número asignado' },
    { icon: '💯', title: 'Fondos Verificados', description: 'Todo el dinero recaudado va directo al tratamiento médico' },
    { icon: '🤝', title: 'Comunidad de Fe', description: 'Respaldado por nuestra iglesia y comunidad de hermanos' },
    { icon: '📱', title: 'Soporte Directo', description: 'Atención personalizada por WhatsApp en todo momento' },
    { icon: '🎁', title: 'Premios Reales', description: 'Todos los premios están listos para ser entregados a los ganadores' },
  ];
}
