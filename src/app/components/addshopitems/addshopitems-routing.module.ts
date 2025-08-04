import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AddshopitemsPage } from './addshopitems.page';

const routes: Routes = [
  {
    path: '',
    component: AddshopitemsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AddshopitemsPageRoutingModule {}
