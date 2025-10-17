import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  authService = inject(AuthService)
  router = inject(Router)
  credentials = { email: '', password: '' }

  submit() {
    if (this.credentials.email && this.credentials.password) {
      this.authService.login(this.credentials)
      this.router.navigate(['/'])
    }
  }
}
