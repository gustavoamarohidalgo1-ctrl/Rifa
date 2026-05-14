import { Component, signal } from '@angular/core';

interface Particle {
  id: number;
  left: number;
  color: string;
  delay: number;
  size: number;
  duration: number;
}

@Component({
  selector: 'app-confetti',
  templateUrl: './confetti.html',
  styleUrl: './confetti.css',
})
export class ConfettiComponent {
  particles = signal<Particle[]>([]);
  isActive = signal(false);

  private colors = ['#e91e8c', '#f472b6', '#f59e0b', '#2563eb', '#10b981', '#8b5cf6', '#f43f5e'];

  fire() {
    const newParticles: Particle[] = Array.from({ length: 60 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      delay: Math.random() * 0.5,
      size: Math.random() * 8 + 4,
      duration: Math.random() * 1.5 + 1.5,
    }));

    this.particles.set(newParticles);
    this.isActive.set(true);

    setTimeout(() => {
      this.isActive.set(false);
      this.particles.set([]);
    }, 3500);
  }
}
