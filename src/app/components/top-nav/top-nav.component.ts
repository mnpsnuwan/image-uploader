import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import {
  NgClass,
  SlicePipe,
  TitleCasePipe,
} from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { LogoutDialogComponent } from '../../dialogs/logout-dialog/logout-dialog.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AuthService, UserProfile } from '../../services/auth.service';

import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {StorageService} from "../../services/storage.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-top-nav',
  templateUrl: './top-nav.component.html',
  styleUrls: ['./top-nav.component.scss'],
  standalone: true,
    imports: [
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        RouterLink,
        MatMenuModule,
        SlicePipe,
        MatSlideToggleModule,
        NgClass,
        TitleCasePipe,
        TranslateModule,
    ],
})
export class TopNavComponent implements OnInit {
  profileForm: FormGroup;
  userProfile: UserProfile | null = null;
  previewUrl: string | null = null;

  isDarkTheme = false;
  @Output() sidenavToggle = new EventEmitter<void>();
  public dialog = inject(MatDialog);
  // public authService = inject(FirebaseAuthService);
  translate = inject(TranslateService);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private storageService: StorageService
  ) {
    this.profileForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: [{ value: '', disabled: true }],
      birthdate: ['']
    });
    this.authService.isAuthenticated().subscribe(isAuth => {
      if (isAuth) {
        this.router.navigate(['/profile']); // redirect to profile after login
      } else {
        this.router.navigate(['/login-redirect']); // or show login form
      }
    });
  }

  username = this.authService.getUsername();
  isLoggedIn = this.authService.isLoggedIn();

  ngOnInit(): void {
    this.initializeTheme();
    this.translate.setDefaultLang('en');

    this.authService.userProfile$.subscribe(profile => {
      if (profile) {
        this.userProfile = profile;
        this.profileForm.patchValue({
          firstName: profile.firstName,
          lastName: profile.lastName,
          email: profile.email,
          birthdate: profile.birthdate
        });
        this.previewUrl = profile.profileImage || null;
      }
    });

  }

  toggleSidenav() {
    this.sidenavToggle.emit();
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    if (this.isDarkTheme) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    localStorage.setItem('dark-theme', JSON.stringify(this.isDarkTheme));
  }

  initializeTheme() {
    const savedTheme = localStorage.getItem('dark-theme');
    console.log('dark', savedTheme);

    if (savedTheme !== null) {
      this.isDarkTheme = JSON.parse(savedTheme);
    } else {
      this.isDarkTheme = false;
    }

    if (this.isDarkTheme) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }

  openLogoutDialog() {
    const dialogRef = this.dialog.open(LogoutDialogComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }

  changeLanguage(lang: string) {
    this.translate.use(lang);
  }
}
