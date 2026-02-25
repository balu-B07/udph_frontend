import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ConfigService } from 'src/app/services/config.service';
import { HttpwrapperService } from 'src/app/services/httpwrapper.service';

@Component({
  selector: 'app-top-nav',
  templateUrl: './top-nav.component.html',
  styleUrls: ['./top-nav.component.scss']
})
export class TopNavComponent implements OnInit {

  selectedMenu = 'Dashboard'
  constructor(
    private router: Router,
    public config: ConfigService,
    public auth: AuthService,
    private http: HttpwrapperService,
  ) { }

  avatarMenuOpen = false;

  toggleAvatarMenu() {
    this.avatarMenuOpen = !this.avatarMenuOpen;
  }

  ngOnInit(): void {
    const storedId = localStorage.getItem('id');
  }

  goToProfile() {
    this.router.navigate(['profile'])
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['login']);
  }

 

selectMenu(menu: string) {
  this.selectedMenu = menu;
}
}
