import { Component, AfterViewInit, ElementRef, viewChild, signal } from '@angular/core';

interface Stat {
  icon: string;
  value: number;
  suffix: string;
  label: string;
  current: number;
}

@Component({
  selector: 'app-stats-counter',
  templateUrl: './stats-counter.html',
  styleUrl: './stats-counter.css',
})
export class StatsCounterComponent implements AfterViewInit {
  statsRef = viewChild<ElementRef>('statsSection');

  stats = signal<Stat[]>([
    { icon: '🎟️', value: 100, suffix: '', label: 'Números Disponibles', current: 0 },
    { icon: '🎁', value: 10, suffix: '', label: 'Premios Increíbles', current: 0 },
    { icon: '💰', value: 10, suffix: '', label: 'Soles por Número', current: 0 },
    { icon: '📺', value: 1, suffix: '', label: 'Sorteo EN VIVO', current: 0 },
  ]);

  private hasAnimated = false;

  ngAfterViewInit() {
    const el = this.statsRef()?.nativeElement;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.hasAnimated) {
          this.hasAnimated = true;
          this.animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
  }

  private animateCounters() {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = this.easeOutCubic(step / steps);
      this.stats.update(stats =>
        stats.map(s => ({ ...s, current: Math.round(s.value * progress) }))
      );
      if (step >= steps) clearInterval(timer);
    }, interval);
  }

  private easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
  }
}
