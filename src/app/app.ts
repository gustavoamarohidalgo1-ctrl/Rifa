import { Component, AfterViewInit, signal } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { CountdownComponent } from './components/countdown/countdown';
import { InfoSectionComponent } from './components/info-section/info-section';
import { PrizesComponent } from './components/prizes/prizes';
import { PriceBannerComponent } from './components/price-banner/price-banner';
import { ProgressBarComponent } from './components/progress-bar/progress-bar';
import { StatsCounterComponent } from './components/stats-counter/stats-counter';
import { NumberGridComponent } from './components/number-grid/number-grid';
import { HowToComponent } from './components/how-to/how-to';
import { TestimonialsComponent } from './components/testimonials/testimonials';
import { TrustBadgesComponent } from './components/trust-badges/trust-badges';
import { CauseComponent } from './components/cause/cause';
import { FaqComponent } from './components/faq/faq';
import { ShareComponent } from './components/share/share';
import { FooterSectionComponent } from './components/footer-section/footer-section';
import { WhatsappFloatComponent } from './components/whatsapp-float/whatsapp-float';
import { BackToTopComponent } from './components/back-to-top/back-to-top';
import { LoadingScreenComponent } from './components/loading-screen/loading-screen';
import { SocialProofToastComponent } from './components/social-proof-toast/social-proof-toast';
import { GalleryComponent } from './components/gallery/gallery';
import { OrganizersComponent } from './components/organizers/organizers';
import { UrgencyBarComponent } from './components/urgency-bar/urgency-bar';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    CountdownComponent,
    InfoSectionComponent,
    StatsCounterComponent,
    PrizesComponent,
    ProgressBarComponent,
    NumberGridComponent,
    PriceBannerComponent,
    HowToComponent,
    TestimonialsComponent,
    TrustBadgesComponent,
    GalleryComponent,
    OrganizersComponent,
    CauseComponent,
    FaqComponent,
    ShareComponent,
    FooterSectionComponent,
    WhatsappFloatComponent,
    BackToTopComponent,
    LoadingScreenComponent,
    SocialProofToastComponent,
    UrgencyBarComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  isLoaded = signal(false);

  onLoaded() {
    this.isLoaded.set(true);
    this.initRevealObserver();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (!this.isLoaded()) {
        this.initRevealObserver();
      }
    }, 4000);
  }

  private initRevealObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    setTimeout(() => {
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => observer.observe(el));
    }, 300);
  }
}
