import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { environment } from '../../../environments/environment';
import { ShopsService } from '../../shared/services/shops.service';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.page.html',
  styleUrls: ['./shop.page.scss'],
  standalone: false
})
export class ShopPage implements OnInit {

  id: any;
  images: any;
  url = environment.backendUrl;
  imageUrl = environment.backendImageUrl;

  constructor(private route: ActivatedRoute,
    private shopsService: ShopsService,
    private sanitizer: DomSanitizer) { }

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');

    this.shopsService.getShopsById(this.id).subscribe((resp:any) => {

      console.log(resp);
      this.images = resp;

    }, (err) => {
      console.log(err);
    })
  }

}
