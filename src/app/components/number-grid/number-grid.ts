import { Component, signal } from '@angular/core';

interface NumberSlot {
  number: number;
  status: 'available' | 'sold' | 'reserved';
}

@Component({
  selector: 'app-number-grid',
  templateUrl: './number-grid.html',
  styleUrl: './number-grid.css',
})
export class NumberGridComponent {
  // Simulated sold numbers
  private soldNumbers = new Set([3, 7, 12, 15, 18, 21, 25, 29, 33, 36, 38, 41, 44, 47, 50, 52, 55, 58, 61, 64, 67, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 91, 93, 95, 97, 99, 2, 5, 8, 11, 14, 17, 20, 23, 26, 30, 34, 37, 40, 43, 46, 49, 53, 56, 59, 62, 65, 68, 71, 73, 75, 77, 79, 81, 83, 85]);
  private reservedNumbers = new Set([1, 10, 28, 42, 60]);

  numbers = signal<NumberSlot[]>(
    Array.from({ length: 100 }, (_, i) => ({
      number: i + 1,
      status: this.soldNumbers.has(i + 1) ? 'sold' as const
        : this.reservedNumbers.has(i + 1) ? 'reserved' as const
        : 'available' as const,
    }))
  );

  selectedNumber = signal<number | null>(null);

  get availableCount(): number {
    return this.numbers().filter(n => n.status === 'available').length;
  }

  get soldCount(): number {
    return this.numbers().filter(n => n.status === 'sold').length;
  }

  selectNumber(slot: NumberSlot) {
    if (slot.status === 'available') {
      this.selectedNumber.set(slot.number);
    }
  }

  buySelected() {
    const num = this.selectedNumber();
    if (num) {
      const msg = `¡Hola! 🎟️ Me interesa comprar el número *${num}* de la Gran Rifa Pro Salud. ¿Cómo puedo realizar el pago?`;
      window.open(`https://wa.me/51972543326?text=${encodeURIComponent(msg)}`, '_blank');
    }
  }
}
