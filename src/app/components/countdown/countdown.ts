import { Component, OnInit, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-countdown',
  templateUrl: './countdown.html',
  styleUrl: './countdown.css',
})
export class CountdownComponent implements OnInit, OnDestroy {
  days = signal('00');
  hours = signal('00');
  minutes = signal('00');
  seconds = signal('00');
  prevSeconds = signal('00');
  isFlipping = signal(false);
  private intervalId: any;

  ngOnInit() {
    this.updateCountdown();
    this.intervalId = setInterval(() => this.updateCountdown(), 1000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  private updateCountdown() {
    const target = new Date('2026-06-05T19:00:00-05:00').getTime();
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      this.days.set('🎉');
      this.hours.set('EN');
      this.minutes.set('VI');
      this.seconds.set('VO');
      return;
    }

    const newSeconds = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, '0');

    // Trigger flip animation
    if (newSeconds !== this.seconds()) {
      this.prevSeconds.set(this.seconds());
      this.isFlipping.set(true);
      setTimeout(() => this.isFlipping.set(false), 300);
    }

    this.days.set(String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'));
    this.hours.set(String(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0'));
    this.minutes.set(String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0'));
    this.seconds.set(newSeconds);
  }
}
