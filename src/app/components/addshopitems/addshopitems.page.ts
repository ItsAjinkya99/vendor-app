import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { ShopsService } from '../../shared/services/shops.service';
import { VegetablesService } from '../../shared/services/vegetables.service';
import { VendorService } from '../../shared/services/vendor.service';


@Component({
  selector: 'app-addshopitems',
  templateUrl: './addshopitems.page.html',
  styleUrls: ['./addshopitems.page.scss'],
  standalone: false
})
export class AddshopitemsPage implements OnInit {

  appstate$: Observable<any> = of(null);
  shopId: number = 0;
  vegetables: any
  addVegetables: number[] = []
  constructor(private router: Router,
    private vegetablesService: VegetablesService,
    private vendorService: VendorService,
    private shopsService: ShopsService) { }

  ngOnInit() {

    const shopId = this.router.getCurrentNavigation()?.extras?.state?.['shopId'];
    console.log(shopId)
    localStorage.setItem('shopId', shopId)
    this.getVegetables()

    // this.getShopId()
  }

  getVegetables() {
    this.shopsService.getAllVegetables().subscribe((resp: any) => {
      console.log(resp)
      this.vegetables = resp
      localStorage.setItem('allVegetables', JSON.stringify(this.vegetables))
    })
  }

  selectVegetables(vegetablesId: number) {
    if (this.addVegetables.includes(vegetablesId)) {
      this.addVegetables = this.addVegetables.filter(el => el !== vegetablesId)
    } else {
      this.addVegetables.push(vegetablesId)
    }
    console.log(this.addVegetables)
  }

  addShopItems() {
    let obj = {
      shopId: localStorage.getItem('shopId'),
      vegetables: this.addVegetables
    }
    this.vendorService.addVendorItems(obj).subscribe((resp: any) => {
      console.log(resp)
      localStorage.removeItem('shopId')
    })
  }

}
