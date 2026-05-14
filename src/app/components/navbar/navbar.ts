import { Component, HostListener, signal, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent implements OnInit, OnDestroy {
  isScrolled = signal(false);
  menuOpen = signal(false);
  activeSection = signal('');
  private scrollRAF: any;

  private sections = ['premios', 'numeros', 'como-participar', 'causa', 'faq'];

  ngOnInit() {
    this.checkActiveSection();
  }

  ngOnDestroy() {
    if (this.scrollRAF) cancelAnimationFrame(this.scrollRAF);
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
    this.checkActiveSection();
  }

  private checkActiveSection() {
    const offset = 150;
    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom >= offset) {
          this.activeSection.set(id);
          return;
        }
      }
    }
  }

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.closeMenu();
  }
}
