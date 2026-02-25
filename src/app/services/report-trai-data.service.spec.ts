import { TestBed } from '@angular/core/testing';

import { ReportTraiDataService } from './report-trai-data.service';

describe('ReportTraiDataService', () => {
  let service: ReportTraiDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReportTraiDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
