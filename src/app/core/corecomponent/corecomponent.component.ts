import { Component, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-corecomponent',
  templateUrl: './corecomponent.component.html',
  styleUrls: ['./corecomponent.component.scss']
})
export class CorecomponentComponent implements OnInit {
  private auth = inject(AuthService)
  loggedIn
  loggedIn$ = this.auth.loggedIn$;
  isLoginPage = false;

  constructor(private router: Router, private cd: ChangeDetectorRef) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.isLoginPage = this.router.url.includes('login');
        this.cd.detectChanges();
      }
    });
  }

  ngOnInit(): void {
    // this.loggedIn=localStorage.getItem('isLoggedIn')


  }

}
