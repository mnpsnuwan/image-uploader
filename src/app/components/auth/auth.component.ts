// src/app/components/auth/auth.component.ts
import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import {AuthService} from '../../services/auth.service';
import {AmplifyAuthenticatorModule} from "@aws-amplify/ui-angular";
import {Router} from "@angular/router";

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AmplifyAuthenticatorModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  authForm: FormGroup;
  confirmForm: FormGroup;
  firstname = [''];
  isLogin = true;
  isConfirming = false;
  loading = false;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      firstName: [''],
      lastName: ['']
    });

    this.confirmForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      confirmationCode: ['', [Validators.required]]
    });
  }

  ngOnInit() {
  }

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.error = '';
    this.success = '';

    if (this.isLogin) {
      this.authForm.get('firstName')?.clearValidators();
      this.authForm.get('lastName')?.clearValidators();
    } else {
      this.authForm.get('firstName')?.setValidators([Validators.required]);
      this.authForm.get('lastName')?.setValidators([Validators.required]);
    }
    this.authForm.get('firstName')?.updateValueAndValidity();
    this.authForm.get('lastName')?.updateValueAndValidity();

    this.authService.isAuthenticated().subscribe(isAuth => {
      if (isAuth) {
        this.router.navigate(['/profile']); // ✅ redirect to profile after login
      } else {
        this.router.navigate(['/login-redirect']); // or show login form
      }
    });
  }

  async onSubmit() {
    if (this.authForm.invalid) return;

    this.loading = true;
    this.error = '';

    try {
      const formValue = this.authForm.value;

      if (this.isLogin) {
        await this.authService.signIn({
          username: formValue.email,
          password: formValue.password
        });
        // this.authService.setUsername(formValue.email);
      } else {
        await this.authService.signUp({
          username: formValue.email,
          password: formValue.password,
          options: {
            userAttributes: {
              given_name: formValue.firstName,
              family_name: formValue.lastName
            }
          }
        });
        this.isConfirming = true;
        this.confirmForm.patchValue({email: formValue.email});
        this.success = 'Please check your email for confirmation code';
      }
    } catch (error: any) {
      this.error = error.message || 'An error occurred';
    } finally {
      this.loading = false;
    }
  }

  async onConfirm() {
    if (this.confirmForm.invalid) return;

    this.loading = true;
    this.error = '';

    try {
      const formValue = this.confirmForm.value;
      await this.authService.confirmSignUp({
        username: formValue.email,
        confirmationCode: formValue.confirmationCode
      });

      this.success = 'Account confirmed! Please sign in.';
      this.isConfirming = false;
      this.isLogin = true;

    } catch (error: any) {
      this.error = error.message || 'Confirmation failed';
    } finally {
      this.loading = false;
    }
  }
}
