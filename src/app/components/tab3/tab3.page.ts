import { Component, OnInit } from '@angular/core';
import { ShopsService } from '../../shared/services/shops.service';
import { VegetablesService } from '../../shared/services/vegetables.service';
import { MaterialModule } from '../../shared/material.module';
import { ToolbarComponent } from '../../shared/toolbar/toolbar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { FileUploader, FileLikeObject } from 'ng2-file-upload';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [MaterialModule, ToolbarComponent, FormsModule],
  standalone: true
})
export class Tab3Page implements OnInit {

  itemType: string = "vegetable"
  items: any[] = [];
  fruits: any[] = [];
  vegetables: any[] = [];
  shops: any[] = [];
  shopId: number = 0;
  fruitChecked: boolean = false;
  vegetableChecked: boolean = false;

  addVegetables: any[] = [];
  addFruits: any[] = [];

  /* public fileUploader: FileUploader = new FileUploader({
    url: "",
    disableMultipart: true, // 'DisableMultipart' must be 'true' for formatDataFunction to be called.
    formatDataFunctionIsAsync: true,
    formatDataFunction: async (item: any) => {
      return new Promise((resolve, reject) => {
        resolve({
          name: item._file.name,
          length: item._file.size,
          contentType: item._file.type,
          date: new Date()
        });
      });
    }
  }); */
  public hasBaseDropZoneOver: boolean = false;
  vegetableName: string = '';

  constructor(private vegetablesService: VegetablesService,
    private shopsService: ShopsService) { }

  ngOnInit() {
    // if (!this.vegetables) {
    this.shopsService.getAllVegetables().subscribe((resp: Object) => {
      console.log(resp)
      this.vegetables = Object.values(resp)

      this.shopsService.getAllFruits().subscribe((resp: Object) => {

        this.fruits = Object.values(resp)

        var myShops = localStorage.getItem('myShops');
        this.shops = JSON.parse(myShops || '{}');
        console.log(this.shops)
      })
    })

  }

  fileOverBase(event: any): void {
    this.hasBaseDropZoneOver = event;
  }
  /* getFiles(): FileLikeObject[] {
    return this.fileUploader.queue.map((fileItem: any) => {
      return fileItem.file;

    });
  } */

  getItems(item: string) {
    this.itemType = item;
    if (this.itemType == 'fruit') {
      this.fruitChecked = !this.fruitChecked
    } else {
      this.vegetableChecked = !this.vegetableChecked
      console.log(this.vegetableChecked)
    }
  }

  selectVegetables(vegetablesId: number) {
    if (this.addVegetables.includes(vegetablesId)) {
      this.addVegetables = this.addVegetables.filter(el => el !== vegetablesId)
    } else {
      this.addVegetables.push(vegetablesId)
    }
    console.log(vegetablesId)
  }

  selectFruits(fruitsId: number) {
    if (this.addFruits.includes(fruitsId)) {
      this.addFruits = this.addVegetables.filter(el => el !== fruitsId)
    } else {
      this.addFruits.push(fruitsId)
    }
    console.log(this.addFruits)
  }

  uploadFiles() {

    // let files = this.getFiles();
    let formData = new FormData();

    // Optional, if you want to use a DTO on your server to grab this data
    formData.append('title', this.vegetableName);
    // Append each of the files
    /* files.forEach((file: any) => {
      formData.append('files[]', file.rawFile, file.name);
    }); */

    this.vegetablesService.uploadFormData(formData).subscribe((resp: object) => {
      console.log(resp);
    });

  }

  addItems() {
    this.items[0] = this.shopId;
    this.items[1] = this.addVegetables;
    this.items[2] = this.addFruits;
    console.log(this.shopId, this.addVegetables, this.addFruits)
    this.shopsService.addShopItems(this.items).subscribe((resp: object) => {
      console.log(resp)
    })
  }

  selectMember() {

  }
}
