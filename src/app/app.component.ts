import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { isAuth } from './shared/functions/is-auth';
import { AsyncPipe, NgIf } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NgIf, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  authService = inject(AuthService)
  router = inject(Router)
  title = 'my-book';
  isAuth$ = isAuth();

  logout() {
    this.authService.logout()
    this.router.navigate(['/login'])
  }
}
