import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpwrapperService } from './httpwrapper.service';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root'
})
export class ReportTraiDataService {



  getStbReconciliationList(): Observable<any> {
    const url = this.config.json.apiEndpointRdbms + 'stbReconcilation';
    return this.http.get(url);
  }
  getChannelReconciliationList(): Observable<any> {
    const url = this.config.json.apiEndpointRdbms + 'channelReconciliation';
    return this.http.get(url);
  }
  
  constructor(
    private http: HttpwrapperService,
    private config: ConfigService
  ) { }

  getSubscriberReconciliationList(): Observable<any> {
    const url = this.config.json.apiEndpointRdbms + 'subscriberReconciliation';
    return this.http.get(url);
  }
  getBouquetReconciliationList(): Observable<any> {
    const url = this.config.json.apiEndpointRdbms + 'bouquetReconciliation';
    return this.http.get(url);
  }
  getBouquetCompositionReconciliationList(): Observable<any> {
    const url = this.config.json.apiEndpointRdbms + 'bouquetCompositionReconciliation';
    return this.http.get(url);
  }
}
