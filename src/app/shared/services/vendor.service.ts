import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VendorService {

  url = environment.backendUrl
  constructor(private http: HttpClient) { }

  addVendorItems(formData?: object) {
    return this.http.post<any>(`${this.url}/vendor/addVegetables`, formData);

  }
}
