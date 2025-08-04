import { TestBed } from '@angular/core/testing';

import { VegetablesService } from './services/vegetables.service';

describe('VegetablesService', () => {
  let service: VegetablesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VegetablesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
