import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, timeout } from 'rxjs';

import { API_BASE_URL } from '../config/api.config';
import { ContactMessage } from '../models/contact.model';
import { PaginatedResponse } from '../models/house.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly requestTimeoutMs = 10000;
  private readonly http = inject(HttpClient);

  sendMessage(house: number, message: string): Observable<ContactMessage> {
    return this.http
      .post<ContactMessage>(`${API_BASE_URL}/contacts/`, { house, message })
      .pipe(timeout(this.requestTimeoutMs));
  }

  getInbox(): Observable<ContactMessage[]> {
    return this.http
      .get<ContactMessage[] | PaginatedResponse<ContactMessage>>(`${API_BASE_URL}/contacts/inbox/`)
      .pipe(
        timeout(this.requestTimeoutMs),
        map((response) => Array.isArray(response) ? response : response.results),
      );
  }

  deleteMessage(id: number): Observable<void> {
    return this.http.delete<void>(`${API_BASE_URL}/contacts/${id}/`).pipe(timeout(this.requestTimeoutMs));
  }
}
