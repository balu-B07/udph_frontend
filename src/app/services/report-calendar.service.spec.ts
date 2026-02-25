import { TestBed } from '@angular/core/testing';

import { ReportCalendarService } from './report-calendar.service';

describe('ReportCalendarService', () => {
  let service: ReportCalendarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReportCalendarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
