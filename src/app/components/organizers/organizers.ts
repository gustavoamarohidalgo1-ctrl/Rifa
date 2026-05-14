import { Component } from '@angular/core';

interface Organizer {
  avatar: string;
  name: string;
  role: string;
  message: string;
}

@Component({
  selector: 'app-organizers',
  templateUrl: './organizers.html',
  styleUrl: './organizers.css',
})
export class OrganizersComponent {
  organizers: Organizer[] = [
    {
      avatar: '👩‍💼',
      name: 'Comité de Solidaridad',
      role: 'Organizadores Principales',
      message: 'Nos hemos unido como familia de fe para llevar esperanza y alivio a quienes más lo necesitan.',
    },
    {
      avatar: '⛪',
      name: 'Iglesia Local',
      role: 'Respaldo Institucional',
      message: 'Como iglesia, apoyamos esta iniciativa con total transparencia y compromiso cristiano.',
    },
    {
      avatar: '💝',
      name: 'Voluntarios',
      role: 'Equipo de Apoyo',
      message: 'Cada uno de nosotros aporta su tiempo y esfuerzo para que esta rifa sea un éxito.',
    },
  ];
}
