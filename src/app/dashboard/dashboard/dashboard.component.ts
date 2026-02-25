import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import { ConfigService } from 'src/app/services/config.service';
import { HttpwrapperService } from 'src/app/services/httpwrapper.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor(public http: HttpwrapperService,
    public config: ConfigService,
  ) { }

  ngOnInit(): void {
  
  }




}
