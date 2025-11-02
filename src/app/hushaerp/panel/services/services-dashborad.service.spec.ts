import { TestBed } from '@angular/core/testing';

import { ServicesDashboradService } from './services-dashborad.service';

describe('ServicesDashboradService', () => {
  let service: ServicesDashboradService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicesDashboradService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
