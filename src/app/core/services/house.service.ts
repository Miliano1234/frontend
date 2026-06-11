import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, timeout } from 'rxjs';

import { API_BASE_URL } from '../config/api.config';
import { House, HouseFilters, PaginatedResponse } from '../models/house.model';

@Injectable({ providedIn: 'root' })
export class HouseService {
  private readonly requestTimeoutMs = 10000;
  private readonly http = inject(HttpClient);

  getHouses(filters: HouseFilters = {}): Observable<PaginatedResponse<House>> {
    return this.http.get<PaginatedResponse<House>>(`${API_BASE_URL}/houses/`, {
      params: this.toParams(filters),
    }).pipe(timeout(this.requestTimeoutMs));
  }

  getHouseById(id: number): Observable<House> {
    return this.http.get<House>(`${API_BASE_URL}/houses/${id}/`).pipe(timeout(this.requestTimeoutMs));
  }

  getNearby(lat: number, lng: number, radius = 10): Observable<House[]> {
    return this.http.get<House[]>(`${API_BASE_URL}/houses/nearby/`, {
      params: new HttpParams()
        .set('lat', String(lat))
        .set('lng', String(lng))
        .set('radius', String(radius)),
    }).pipe(timeout(this.requestTimeoutMs));
  }

  getFavorites(): Observable<House[]> {
    return this.http.get<House[]>(`${API_BASE_URL}/houses/favorites/`).pipe(timeout(this.requestTimeoutMs));
  }

  toggleFavorite(id: number): Observable<{ status: string }> {
    return this.http
      .post<{ status: string }>(`${API_BASE_URL}/houses/${id}/favorite/`, {})
      .pipe(timeout(this.requestTimeoutMs));
  }

  getMine(): Observable<House[]> {
    return this.http.get<House[]>(`${API_BASE_URL}/houses/mine/`).pipe(timeout(this.requestTimeoutMs));
  }

  createHouse(payload: FormData): Observable<House> {
    return this.http.post<House>(`${API_BASE_URL}/houses/`, payload).pipe(timeout(this.requestTimeoutMs));
  }

  deleteHouse(id: number): Observable<void> {
    return this.http.delete<void>(`${API_BASE_URL}/houses/${id}/`).pipe(timeout(this.requestTimeoutMs));
  }

  private toParams(filters: HouseFilters): HttpParams {
    let params = new HttpParams();

    for (const [key, value] of Object.entries(filters)) {
      if (value === null || value === undefined || value === '') {
        continue;
      }

      params = params.set(key, String(value));
    }

    return params;
  }
}
