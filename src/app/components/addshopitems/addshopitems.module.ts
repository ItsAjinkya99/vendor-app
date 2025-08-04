import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddshopitemsPageRoutingModule } from './addshopitems-routing.module';
import { AddshopitemsPage } from './addshopitems.page';
import { VegetablesComponent } from './vegetables/vegetables.component';
import { FruitsComponent } from './fruits/fruits.component';
import { MaterialModule } from '../../shared/material.module';
// import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    AddshopitemsPageRoutingModule,
    // SharedModule,
    MaterialModule
  ],
  declarations: [AddshopitemsPage, VegetablesComponent, FruitsComponent]
})
export class AddshopitemsPageModule { }
