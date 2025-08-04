import { HttpClient, HttpHeaders } from '@angular/common/http';
import { EventEmitter, Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from '../../../environments/environment';

// declare var EventSource;
@Injectable({ providedIn: "root" })
export class ShopsService {

    url = environment.backendUrl;

    shops: EventEmitter<any> = new EventEmitter<any>();

    constructor(private http: HttpClient,
        private router: Router,
        private route: ActivatedRoute) {
    }

    setShopsData(shopsData: object) {

        this.router.navigate(["../home"], { relativeTo: this.route, state: { shopsData: shopsData } });

    }

    getShops(): Observable<any> {

        return this.http.get(this.url + '/vendor/findMyShops')
    }

    getShopsById(id: number): Observable<any> {

        return this.http.get(this.url + '/shops/getShopData/' + id)
    }

    getVegetable(id: number): Observable<any> {
        return this.http.get<any>(this.url + '/vegetables/' + id);
    }

    getVegetablesPics(): Observable<any> {
        return this.http.get<any>(this.url + '/vegetables/images')
    }

    observeMessages(sseUrl: string): Observable<string> {
        return new Observable<string>(obs => {
            const es = new EventSource(sseUrl, { withCredentials: true });
            es.addEventListener('message', (evt) => {
                console.log(evt.data);
                obs.next(evt.data);
            });
            return () => es.close();
        });
    }

    getAllUsers(): Observable<any> {
        return this.http.get<any>(this.url + '/vendor/getAllUsers')
    }

    addShop(data: object) {
        return this.http.post(this.url + '/vendor/createShop', data)
    }

    getAllVegetables(): Observable<any> {
        return this.http.get<any>(`${this.url}/vegetables`);
    }

    getAllFruits(): Observable<any> {
        return this.http.get<any>(`${this.url}/fruits`)
    }

    addShopItems(shopItems: any): Observable<any> {
        return this.http.post(this.url + '/shops/addShopItems', shopItems)
    }
}
