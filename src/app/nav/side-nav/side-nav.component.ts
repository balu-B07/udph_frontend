import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs';
import { ConfigService } from 'src/app/services/config.service';
import { HttpwrapperService } from 'src/app/services/httpwrapper.service';
import { ToastService } from 'src/app/services/toast.service';
@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss']
})
export class SideNavComponent implements OnInit {

  menuInfo: any = [];
  selectedMenu: string = '';

  menuIcons: { [key: string]: string } = {
    Dashboard: 'dashboard',
    Manage: 'smart_display',
    Content: 'subscriptions',
    Communication: 'mail',
    Subscription: 'subscriptions',
    Reports: 'assignment',
    Logs: 'event_note',
    Accounts: 'image',
    Settings: 'settings'
  };

  constructor(
    private router: Router,
    private config: ConfigService,
    private http: HttpwrapperService,
    private toastService: ToastService
  ) { }

  userType

  ngOnInit(): void {
    this.userType = localStorage.getItem('userType')

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.setActiveMenu((event as NavigationEnd).urlAfterRedirects);
      });

  }

  activeSubmenu: string | null = null;
  menuTopPosition
  menuArray = [];




  routeToSubmenu(submenu) {
    console.log(submenu)
    this.selectedMenu = submenu;
    switch (submenu) {
      case 'Dashboard':
        this.router.navigateByUrl('/dashboard');
        break;
      case 'Orders':
        this.router.navigateByUrl('/orders');
        break;

      case 'Stock':
        this.router.navigateByUrl('/stock');
        break;
     
      default:
        this.router.navigateByUrl('/dashboard');
        break;
    }
  }

  calculateSubmenuTop(event: MouseEvent) {
    const target = event.currentTarget as HTMLElement;
    const menuItemTop = target.offsetTop + 48;
    this.menuTopPosition = `${menuItemTop}px`;
  }

  setActiveMenu(url: string) {
    if (url.includes('/lco')) this.selectedMenu = 'Manage';
    else if (url.includes('/mso')) this.selectedMenu = 'Manage';
    else if (url.includes('/distributor')) this.selectedMenu = 'Manage';
    else if (url.includes('/subscriber')) this.selectedMenu = 'Manage';
    else if (url.includes('/stb')) this.selectedMenu = 'Manage';
    else if (url.includes('/distributor')) this.selectedMenu = 'Manage';
    else if (url.includes('/location')) this.selectedMenu = 'Manage';
    else if (url.includes('/mail')) this.selectedMenu = 'Communication';
    else if (url.includes('/osd')) this.selectedMenu = 'Communication';
    else if (url.includes('/finger-print')) this.selectedMenu = 'Communication';
    else if (url.includes('/broadcaster')) this.selectedMenu = 'Content';
    else if (url.includes('/channel')) this.selectedMenu = 'Content';
    else if (url.includes('/bouquet')) this.selectedMenu = 'Content';
    else if (url.includes('/subscription')) this.selectedMenu = 'Subscription';
    else if (url.includes('/reports-trai')) this.selectedMenu = 'Reports';
    else if (url.includes('/logs')) this.selectedMenu = 'Logs';
    else if (url.includes('/wallet')) this.selectedMenu = 'Accounts';
    else if (url.includes('/invoice')) this.selectedMenu = 'Accounts';
    else if (url.includes('/general-settings') || url.includes('/access-control') || url.includes('/ad-manager')
      || url.includes('/ota-manager'))
      this.selectedMenu = 'Settings';
    else if (url.includes('/dashboard')) this.selectedMenu = 'Dashboard';
    else this.selectedMenu = 'Dashboard';
  }


}
