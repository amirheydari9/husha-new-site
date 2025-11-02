import { TestBed } from '@angular/core/testing';

import { ShopingCardService } from './shoping-card.service';

describe('ShopingCardService', () => {
  let service: ShopingCardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShopingCardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
