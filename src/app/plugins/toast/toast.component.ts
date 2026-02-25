import { Component, OnInit } from '@angular/core';
import { ToastInfo } from '../toastinfo';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent implements OnInit {

  activeToasts: ToastInfo[] = [];
  isIE = false;
  constructor(private toastService: ToastService) { }

  ngOnInit() {
    this.toastService.getToasts().subscribe((data: ToastInfo[]) => {
      this.activeToasts = data;
    });
    const ua = window.navigator.userAgent;
    const trident = ua.indexOf('Trident/');
    if (trident > 0) {
      const rv = ua.indexOf('rv:');
      if (rv > 0) {
        this.isIE = true;
      } else {
        this.isIE = false;
      }
    }
  }

  onToastClick(id: string) {
    this.toastService.removeToast(id);
  }

}
