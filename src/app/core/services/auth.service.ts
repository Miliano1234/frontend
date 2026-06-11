import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, switchMap, tap, timeout } from 'rxjs';

import { API_BASE_URL } from '../config/api.config';
import { LoginPayload, LoginResponse, RegisterPayload, User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly requestTimeoutMs = 10000;
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly accessTokenKey = 'estate.access_token';
  private readonly refreshTokenKey = 'estate.refresh_token';
  private readonly userKey = 'estate.user';

  private readonly accessTokenSignal = signal<string | null>(this.readValue(this.accessTokenKey));
  private readonly refreshTokenSignal = signal<string | null>(this.readValue(this.refreshTokenKey));
  private readonly currentUserSignal = signal<User | null>(this.readUser());

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.accessTokenSignal());
  readonly isAgent = computed(() => {
    const role = this.currentUserSignal()?.role;
    return role === 'agent' || role === 'admin';
  });

  accessToken(): string | null {
    return this.accessTokenSignal();
  }

  login(payload: LoginPayload): Observable<void> {
    return this.http.post<LoginResponse>(`${API_BASE_URL}/users/login/`, payload).pipe(
      timeout(this.requestTimeoutMs),
      tap((response) => this.persistSession(response)),
      map(() => void 0),
    );
  }

  register(payload: RegisterPayload): Observable<void> {
    return this.http.post<User>(`${API_BASE_URL}/users/register/`, payload).pipe(
      timeout(this.requestTimeoutMs),
      switchMap(() =>
        this.login({
          email: payload.email,
          password: payload.password,
        }),
      ),
    );
  }

  refreshProfile(): Observable<User> {
    return this.http.get<User>(`${API_BASE_URL}/users/me/`).pipe(
      timeout(this.requestTimeoutMs),
      tap((user) => this.persistUser(user)),
    );
  }

  logout(redirect = true): void {
    this.accessTokenSignal.set(null);
    this.refreshTokenSignal.set(null);
    this.currentUserSignal.set(null);

    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(this.accessTokenKey);
      window.localStorage.removeItem(this.refreshTokenKey);
      window.localStorage.removeItem(this.userKey);
    }

    if (redirect) {
      void this.router.navigateByUrl('/');
    }
  }

  private persistSession(response: LoginResponse): void {
    this.accessTokenSignal.set(response.access);
    this.refreshTokenSignal.set(response.refresh);
    this.currentUserSignal.set(response.user);

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(this.accessTokenKey, response.access);
      window.localStorage.setItem(this.refreshTokenKey, response.refresh);
      window.localStorage.setItem(this.userKey, JSON.stringify(response.user));
    }
  }

  private persistUser(user: User): void {
    this.currentUserSignal.set(user);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(this.userKey, JSON.stringify(user));
    }
  }

  private readValue(key: string): string | null {
    if (typeof window === 'undefined') {
      return null;
    }

    return window.localStorage.getItem(key);
  }

  private readUser(): User | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const raw = window.localStorage.getItem(this.userKey);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}
