import { Component, OnInit, signal, output } from '@angular/core';

@Component({
  selector: 'app-loading-screen',
  templateUrl: './loading-screen.html',
  styleUrl: './loading-screen.css',
})
export class LoadingScreenComponent implements OnInit {
  progress = signal(0);
  loadingText = signal('Cargando solidaridad...');
  isHidden = signal(false);
  isExiting = signal(false);
  loaded = output<boolean>();

  private messages = [
    'Cargando solidaridad...',
    'Preparando premios...',
    'Encendiendo la esperanza...',
    'Casi listo...',
    '¡Bienvenido! 🎉',
  ];

  ngOnInit() {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 15 + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        this.loadingText.set(this.messages[4]);
        setTimeout(() => {
          this.isExiting.set(true);
          setTimeout(() => {
            this.isHidden.set(true);
            this.loaded.emit(true);
          }, 600);
        }, 400);
      } else {
        const msgIndex = Math.min(Math.floor(current / 25), 3);
        this.loadingText.set(this.messages[msgIndex]);
      }
      this.progress.set(Math.min(current, 100));
    }, 200);
  }
}
