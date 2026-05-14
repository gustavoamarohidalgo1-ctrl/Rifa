import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.css',
})
export class ProgressBarComponent implements OnInit {
  sold = signal(0);
  total = 100;
  percentage = signal(0);
  targetSold = 67; // números vendidos simulados

  ngOnInit() {
    // Animate counting up
    let current = 0;
    const increment = this.targetSold / 40;
    const interval = setInterval(() => {
      current += increment;
      if (current >= this.targetSold) {
        current = this.targetSold;
        clearInterval(interval);
      }
      this.sold.set(Math.round(current));
      this.percentage.set(Math.round((current / this.total) * 100));
    }, 50);
  }
}
