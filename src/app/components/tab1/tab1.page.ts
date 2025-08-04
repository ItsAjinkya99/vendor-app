import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ShopsService } from '../../shared/services/shops.service';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../shared/material.module';
import { ToolbarComponent } from '../../shared/toolbar/toolbar.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [MaterialModule, ToolbarComponent, FormsModule, RouterModule],
  standalone: true
})
export class Tab1Page implements OnInit {

  shops: any
  order: any;
  messages: Array<string> = [];

  slideOptions = {
    slidesPerView: 1.1
  }

  constructor(private shopsService: ShopsService,
    private router: Router,
    public route: ActivatedRoute) {
    const shops = this.router.getCurrentNavigation()?.extras?.state?.['shops'];
    console.log("tab1 page initialized")
  }

  ngOnInit() {
console.log("tab1 page ngOnInit called")
    this.getShops()
  }

  callVegetableImages() {
    this.shopsService.getVegetablesPics().subscribe((data) => {
      console.log(data)
    })
  }

  getShops() {

    this.shopsService.getShops().subscribe((data) => {
      this.shops = data;

      localStorage.setItem('myShops', JSON.stringify(this.shops))
    })

  }

  individualShopPage(shopId: number) {

  }
}
