import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShopPageRoutingModule } from './shop-routing.module';
import { ShopPage } from './shop.page';
// import { SharedModule } from '../../modules/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ShopPageRoutingModule,
    // SharedModule
  ],
  declarations: [ShopPage]
})
export class ShopPageModule {}
