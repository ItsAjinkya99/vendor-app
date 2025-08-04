import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VegetablesService {

  url = environment.backendUrl

  constructor(private http: HttpClient) { }

  public uploadFormData(formData?: any) {
    return this.http.post<any>(`${this.url}/vegetables/uploadVegetable`, formData);
  }


}
