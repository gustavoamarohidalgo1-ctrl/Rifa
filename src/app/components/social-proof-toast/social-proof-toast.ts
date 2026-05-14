import { Component, OnInit, OnDestroy, signal } from '@angular/core';

interface ToastData {
  name: string;
  number: number;
  timeAgo: string;
  avatar: string;
}

@Component({
  selector: 'app-social-proof-toast',
  templateUrl: './social-proof-toast.html',
  styleUrl: './social-proof-toast.css',
})
export class SocialProofToastComponent implements OnInit, OnDestroy {
  isVisible = signal(false);
  currentToast = signal<ToastData | null>(null);
  private intervalId: any;
  private timeoutId: any;
  private toastIndex = 0;

  private toasts: ToastData[] = [
    { name: 'María G.', number: 42, timeAgo: 'hace 3 min', avatar: '👩' },
    { name: 'Carlos R.', number: 15, timeAgo: 'hace 5 min', avatar: '👨' },
    { name: 'Ana L.', number: 78, timeAgo: 'hace 8 min', avatar: '👩‍🦱' },
    { name: 'Pedro M.', number: 33, timeAgo: 'hace 12 min', avatar: '👨‍🦳' },
    { name: 'Rosa S.', number: 61, timeAgo: 'hace 15 min', avatar: '👩‍🦰' },
    { name: 'Luis F.', number: 7, timeAgo: 'hace 20 min', avatar: '🧑' },
    { name: 'Claudia V.', number: 89, timeAgo: 'hace 25 min', avatar: '👩‍💼' },
    { name: 'Juan P.', number: 22, timeAgo: 'hace 30 min', avatar: '👨‍💼' },
  ];

  ngOnInit() {
    // Show first toast after 8 seconds
    this.timeoutId = setTimeout(() => {
      this.showNextToast();
      // Then every 12 seconds
      this.intervalId = setInterval(() => this.showNextToast(), 12000);
    }, 8000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
    clearTimeout(this.timeoutId);
  }

  private showNextToast() {
    const toast = this.toasts[this.toastIndex % this.toasts.length];
    this.currentToast.set(toast);
    this.isVisible.set(true);
    this.toastIndex++;

    // Hide after 5 seconds
    setTimeout(() => this.isVisible.set(false), 5000);
  }

  dismiss() {
    this.isVisible.set(false);
  }
}
