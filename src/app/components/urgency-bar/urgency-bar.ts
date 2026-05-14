import { Component, HostListener, signal, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-urgency-bar',
  templateUrl: './urgency-bar.html',
  styleUrl: './urgency-bar.css',
})
export class UrgencyBarComponent implements OnInit, OnDestroy {
  isVisible = signal(false);
  timeLeft = signal('');
  private intervalId: any;

  ngOnInit() {
    this.updateTime();
    this.intervalId = setInterval(() => this.updateTime(), 1000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isVisible.set(window.scrollY > 800);
  }

  private updateTime() {
    const target = new Date('2026-06-05T19:00:00-05:00').getTime();
    const diff = target - Date.now();
    if (diff <= 0) { this.timeLeft.set('¡EN VIVO AHORA!'); return; }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    this.timeLeft.set(`${d}d ${h}h ${m}m ${s}s`);
  }

  scrollToNumbers() {
    document.getElementById('numeros')?.scrollIntoView({ behavior: 'smooth' });
  }
}
