import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MaintenanceComponent } from './pages/maintenance/maintenance.component';
import { MAINTENANCE_MODE } from './maintenance.config';
import { isPlatformBrowser } from '@angular/common';
import AOS from 'aos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, MaintenanceComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'harishree_crop_science';
  readonly maintenanceMode = MAINTENANCE_MODE;

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      if (this.maintenanceMode) {
        return;
      }
      AOS.init({ duration: 600, easing: 'ease-out', once: true, offset: 60 });
      this.router.events.subscribe((event) => {
        if (event instanceof NavigationEnd) {
          setTimeout(() => AOS.refresh(), 50);
        }
      });
    }
  }
}
