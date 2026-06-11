import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AuthService } from './core/services/auth.service';
import { NavbarComponent } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(private readonly auth: AuthService) {
    if (this.auth.accessToken()) {
      this.auth.refreshProfile().subscribe({
        error: () => this.auth.logout(false),
      });
    }
  }
}
