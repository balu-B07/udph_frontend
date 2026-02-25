import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastType } from 'src/app/plugins/toastinfo';
import { AuthService } from 'src/app/services/auth.service';
import { ConfigService } from 'src/app/services/config.service';
import { HttpwrapperService } from 'src/app/services/httpwrapper.service';
import { ToastService } from 'src/app/services/toast.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  loginForm: FormGroup;
  forgotPassword: boolean = false;
  otpVerified = false;
  loadingFlag = false;
  hidePassword = false;
  invalidCredentials = false;

  private auth = inject(AuthService)


  showPasswordField = false;


  constructor(
    private config: ConfigService,
    public router: Router,
    private http: HttpwrapperService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.auth.setlogin(false)
  }


  initForm(): void {
    this.loginForm = new FormGroup({
      user: new FormControl('', [Validators.required]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
      ]),
    });
  }

  get user(): FormControl {
    return this.loginForm.get('user') as FormControl;
  }

  get password(): FormControl {
    return this.loginForm.get('password') as FormControl;
  }


  login(): void {
    const body = this.loginForm.value;
    if (this.user.value == 'Balaji' && this.password.value == 'Balaji@123') {
      localStorage.setItem('isLoggedin', 'true');
        localStorage.setItem('userType', 'Admin');
      this.router.navigate(['dashboard']);
    }
    if (this.user.value == 'User' && this.password.value == 'User@123') {
      localStorage.setItem('isLoggedin', 'true');
       localStorage.setItem('userType', 'User');
      this.router.navigate(['dashboard']);
    }
    else {
      alert("Wrong Credentials please enter it again")
    }
  }

  clear(): void {
    this.loginForm.reset();
    this.loginForm.patchValue({
      deviceName: window.location.hostname
    });
  }


  showPassword(): void {
    this.showPasswordField = !this.showPasswordField;
  }


  ngOnDestroy(): void {
    this.auth.setlogin(true)
  }



}
