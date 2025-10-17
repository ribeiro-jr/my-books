import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient)

  isAuth$ = new BehaviorSubject(false)

  login(credentials: { email: string, password: string }) {
    return this.isAuth$.next(true)
  }


  logout() {
    return this.isAuth$.next(false)
  }

  getToken() {
    return 'f7eb869b-c658-45da-a218-405d008896a7';
  }
}
