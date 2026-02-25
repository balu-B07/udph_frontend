import { Injectable } from '@angular/core';
import * as moment from 'moment';


@Injectable({
  providedIn: 'root'
})
export class ReportCalendarService {

  constructor() { }

  startDate: moment.Moment;
  endDate: moment.Moment;

  initDate(): void {
    this.startDate = moment().subtract(6, 'days');
    this.endDate = moment();
  }
  setDate(ev: any): void {
    this.startDate = ev.startDate;
    this.endDate = ev.endDate;
  }

  getDate(): any {
    return {
      startDate: this.startDate,
      endDate: this.endDate
    };
  }
}

