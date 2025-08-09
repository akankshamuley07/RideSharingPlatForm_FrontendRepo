import { TestBed } from '@angular/core/testing';

import { InvestigationDetailsService } from './investigation-details.service';

describe('InvestigationDetailsService', () => {
  let service: InvestigationDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InvestigationDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
