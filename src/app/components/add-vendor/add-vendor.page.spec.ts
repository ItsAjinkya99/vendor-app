import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AddVendorPage } from './add-vendor.page';

describe('AddVendorPage', () => {
  let component: AddVendorPage;
  let fixture: ComponentFixture<AddVendorPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AddVendorPage ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddVendorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
