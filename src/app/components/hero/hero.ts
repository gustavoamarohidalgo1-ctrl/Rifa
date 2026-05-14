import { Component, OnInit, ElementRef, viewChild } from '@angular/core';
import { ConfettiComponent } from '../confetti/confetti';

@Component({
  selector: 'app-hero',
  imports: [ConfettiComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroComponent implements OnInit {
  particlesContainer = viewChild<ElementRef>('particles');
  confettiRef = viewChild(ConfettiComponent);

  ngOnInit() {
    setTimeout(() => this.createParticles(), 100);
  }

  onCtaClick(event: Event) {
    event.preventDefault();
    this.confettiRef()?.fire();
    setTimeout(() => {
      document.getElementById('numeros')?.scrollIntoView({ behavior: 'smooth' });
    }, 800);
  }

  createParticles() {
    const container = this.particlesContainer()?.nativeElement;
    if (!container) return;
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 12 + 4;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 6 + 's';
      particle.style.animationDuration = (Math.random() * 6 + 5) + 's';
      container.appendChild(particle);
    }
  }
}
