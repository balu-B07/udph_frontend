import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {


  // menuInfo: MenuInfo[];

  // private loggedInSubject = new BehaviorSubject<boolean>(true);
  // loggedIn$ = this.loggedInSubject.asObservable();
  amount: any = 0;

  private loggedInSubject: BehaviorSubject<boolean>;
  loggedIn$: Observable<boolean>;

  constructor(
    private http: HttpClient,
    private config: ConfigService,
    private router: Router,
  ) {
    const storedLogin = localStorage.getItem('isLoggedIn') === 'true';
    this.loggedInSubject = new BehaviorSubject<boolean>(storedLogin);
    this.loggedIn$ = this.loggedInSubject.asObservable();
  }

  login(data): Observable<any> {
    return this.http.post(this.config.json.apiEndpoint + 'auth/login', data);
  }

  loggedin() {
    return localStorage.getItem('token') != null;
  }

  pathValidity(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return true;
  }

  gettoken() {
    return localStorage.getItem('token')
  }


  setlogin(state: boolean): void {
    localStorage.setItem('isLoggedIn', state.toString());
    this.loggedInSubject.next(state);
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.clear()
    localStorage.setItem('STATE', 'false');
    localStorage.setItem('ROLE', '');
    this.loggedInSubject.next(false);
  }

  getRole(): string {
    return localStorage.getItem('ROLE');
  }


  isLoggedIn(): any {
    const loggedIn = localStorage.getItem('STATE');
    if (loggedIn === 'true') {
      return true;
    } else {
      return false;
    }
  }


  getId(): string {
    return (localStorage.getItem('id'));
  }


 getUserData(): any {
    // if (this.getRole() === 'LCO') {
    const lco = atob(window.localStorage.getItem('lco'));
    return JSON.parse(lco);
    // }
  }

  getToken(): string {
    return localStorage.getItem('TOKEN');
  }

  getLcoId(): string {
    return atob(localStorage.getItem('id'));
  }

  
  getDistributorData(): any {
    const lco = window.localStorage.getItem('profileInfo');
    return JSON.parse(lco);
  }

  afterLogin(res) {
    if (res.statusCode !== 200) {
      alert(res.message);
      return;
    }
    let data = res.data;
    localStorage.setItem('STATE', 'true');
    localStorage.setItem('token', data.token);
    localStorage.setItem('isLoggedIn', 'true');
    const { bouquets, ...newUser } = data.currentUser;
    localStorage.setItem('profileInfo', JSON.stringify(newUser));
    localStorage.setItem('user', data.currentUser.name);
    window.localStorage.setItem('id', (data.currentUser.id));
    if ((data.userType as string).toLocaleUpperCase() == 'LCO') {
      window.localStorage.setItem('lco', (JSON.stringify(data.currentUser)));
      window.localStorage.setItem('menus', (JSON.stringify(data.menus)));
      localStorage.setItem('ROLE', "LCO");
    }
    if ((data.userType as string).toLocaleUpperCase() == 'MSO') {
      window.localStorage.setItem('mso', (JSON.stringify(data.currentUser)));
      window.localStorage.setItem('menus', (JSON.stringify(data.menus)));
      window.localStorage.setItem('aclGroupId', (data.currentUser.aclGroupId));
      localStorage.setItem('ROLE', 'MSO');
    }
    if ((data.userType as string).toLocaleUpperCase() == 'DISTRIBUTOR') {
      window.localStorage.setItem('distributor', (JSON.stringify(data.currentUser))
      );
      window.localStorage.setItem('menus', (JSON.stringify(data.menus)));
      localStorage.setItem('ROLE', 'Distributor');
    }
    this.loggedInSubject.next(true);
    this.router.navigate(['dashboard']);
  }


}



