import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private baseUrl = environment.apiBaseUrl.replace('/api', ''); // Remove /api for root-level endpoint

  constructor(private http: HttpClient) {}

  submitContactMessage(data: ContactMessage): Observable<ContactMessage> {
    return this.http.post<ContactMessage>(`${this.baseUrl}/contact/`, data);
  }
}
