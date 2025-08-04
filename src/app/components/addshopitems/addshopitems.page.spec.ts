import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AddshopitemsPage } from './addshopitems.page';

describe('AddshopitemsPage', () => {
  let component: AddshopitemsPage;
  let fixture: ComponentFixture<AddshopitemsPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AddshopitemsPage ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddshopitemsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
