import { Component, OnInit, OnDestroy, signal } from '@angular/core';

interface Testimonial {
  name: string;
  avatar: string;
  text: string;
  role: string;
}

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  testimonials: Testimonial[] = [
    { name: 'María Elena', avatar: '👩‍🦱', text: '¡Ya compré mis 3 números! Es hermoso ver cómo la comunidad se une por una causa tan noble. Dios bendiga a todos los que participan.', role: 'Hermana de la iglesia' },
    { name: 'Carlos Huamán', avatar: '👨', text: 'Los premios son increíbles y saber que mi aporte va directamente a ayudar a alguien me llena el corazón. ¡Participen, no se van a arrepentir!', role: 'Miembro de la comunidad' },
    { name: 'Rosa Mendoza', avatar: '👩', text: 'Compré números para toda mi familia. Es una excelente causa y los premios están geniales. Que Dios multiplique cada sol aportado.', role: 'Voluntaria' },
    { name: 'Juan Pablo', avatar: '👨‍🦳', text: 'Admiro la organización de esta rifa. Todo es transparente y el sorteo en vivo da mucha confianza. ¡Bendiciones para todos!', role: 'Pastor auxiliar' },
    { name: 'Ana Lucía', avatar: '👩‍🦰', text: 'Primera vez que participo en algo así y me encanta la causa. Ya compartí con todos mis contactos. ¡Juntos sí se puede!', role: 'Amiga de la iglesia' },
  ];

  currentIndex = signal(0);
  isTransitioning = signal(false);
  private intervalId: any;

  get current(): Testimonial {
    return this.testimonials[this.currentIndex()];
  }

  ngOnInit() {
    this.intervalId = setInterval(() => this.next(), 5000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  next() {
    this.isTransitioning.set(true);
    setTimeout(() => {
      this.currentIndex.update(i => (i + 1) % this.testimonials.length);
      this.isTransitioning.set(false);
    }, 300);
  }

  prev() {
    this.isTransitioning.set(true);
    setTimeout(() => {
      this.currentIndex.update(i => (i - 1 + this.testimonials.length) % this.testimonials.length);
      this.isTransitioning.set(false);
    }, 300);
  }

  goTo(index: number) {
    if (index === this.currentIndex()) return;
    this.isTransitioning.set(true);
    setTimeout(() => {
      this.currentIndex.set(index);
      this.isTransitioning.set(false);
    }, 300);
  }
}
