import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NavigationExtras, Route, Router } from '@angular/router';
import { ShopsService } from '../../shared/services/shops.service';
import { MaterialModule } from '../../shared/material.module';
import { ToolbarComponent } from '../../shared/toolbar/toolbar.component';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [MaterialModule, FormsModule, ToolbarComponent],
  standalone: true
})
export class Tab2Page {

  users: any;
  assignedUser: string = '';
  constructor(private shopsService: ShopsService,
    private router: Router) { }

  addShop(formData: NgForm) {
    let data: any = {};
    Object.assign(data, formData.value)
    data.userId = this.assignedUser.toString()

    this.shopsService.addShop(data).subscribe((resp: any) => {
      console.log(resp)
      if (resp.id) {
        const navigationExtras: NavigationExtras = { state: { shopId: resp?.id } };
        this.router.navigate(['addshopitems'], navigationExtras)
      } else {
        console.log("some error occured")
      }
    });
  }

  getUsers() {
    this.shopsService.getAllUsers().subscribe((res) => {
      this.users = res
    }, (err) => {
      console.log(err)
    })
  }

  assignUser() {

  }
}
