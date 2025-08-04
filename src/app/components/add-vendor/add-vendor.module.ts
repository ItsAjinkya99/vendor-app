import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddVendorPageRoutingModule } from './add-vendor-routing.module';
import { AddVendorPage } from './add-vendor.page';
import { MaterialModule } from '../../shared/material.module';
// import { MaterialModule } from 'src/app/modules/shared/material.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    AddVendorPageRoutingModule,
    MaterialModule
  ],
  declarations: [AddVendorPage]
})
export class AddVendorPageModule {}
