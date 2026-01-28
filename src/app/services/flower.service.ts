import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Category {
  id: number;
  name: string;
}

export interface Flower {
  id: number;
  name: string;
  price: number;
  image_url: string;
  description: string;
  care_info: string;
  flower_type: string;
  category: Category | null;
}

@Injectable({
  providedIn: 'root'
})
export class FlowerService {

  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getFlowers(params?: any): Observable<Flower[]> {
    return this.http.get<any>(`${this.baseUrl}/flowers/`, { params }).pipe(
      map((res) => (res && res.results ? res.results : res))
    );
  }

  getFlower(id: number): Observable<Flower> {
    return this.http.get<Flower>(`${this.baseUrl}/flowers/${id}/`);
  }

  getFeatured(): Observable<Flower[]> {
    return this.http.get<Flower[]>(`${this.baseUrl}/home-featured/`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/categories/`);
  }
}
