import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IProduct, ProductResponse } from 'src/app/modules/product';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // ✅ Get all products (LIST API)
  getAllProducts(limit: number = 100): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(
      `${this.baseUrl}/products?limit=${limit}`
    );
  }

  // ✅ Get single product (DETAIL API)
  getProductById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(
      `${this.baseUrl}/products/${id}`
    );
  }
}
