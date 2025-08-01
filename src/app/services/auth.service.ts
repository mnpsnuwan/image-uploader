// src/app/services/auth.service.ts
import {Injectable, signal} from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import {
  signUp,
  signIn,
  signOut,
  confirmSignUp,
  getCurrentUser,
  updateUserAttributes,
  fetchUserAttributes,
  type SignUpInput,
  type SignInInput,
  type ConfirmSignUpInput
} from 'aws-amplify/auth';

export interface UserProfile {
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  birthdate?: string;
  profileImage?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<any>(null);
  private userProfileSubject = new BehaviorSubject<UserProfile | null>(null);
  private usernameSignal = signal<string | null>(null);
  private isLoggedInSignal = signal<boolean>(false);

  public currentUser$ = this.currentUserSubject.asObservable();
  public userProfile$ = this.userProfileSubject.asObservable();

  constructor(private router: Router) {
    this.checkAuthState();
    console.log('first call');
    const storedUsername = localStorage.getItem('firstname');
    if (storedUsername) {
      this.usernameSignal.set(storedUsername);
      this.isLoggedInSignal.set(true);
    }
  }

  setUsername(username: string) {
    localStorage.setItem('username', username);
    this.usernameSignal.set(username);
    this.isLoggedInSignal.set(true);
  }

  setLoggedIn(isloggedIn: boolean){
    this.isLoggedInSignal.set(isloggedIn);
  }

  async checkAuthState() {
    try {
      const user = await getCurrentUser();
      this.currentUserSubject.next(user);
      await this.loadUserProfile();
    } catch (error) {
      this.currentUserSubject.next(null);
      this.userProfileSubject.next(null);
    }
  }

  async signUp(signUpData: SignUpInput) {
    try {
      const result = await signUp({
        ...signUpData,
        options: {
          userAttributes: {
            email: signUpData.username,
            given_name: signUpData.options?.userAttributes?.given_name || '',
            family_name: signUpData.options?.userAttributes?.family_name || ''
          }
        }
      });
      return result;
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    }
  }

  async confirmSignUp(confirmSignUpData: ConfirmSignUpInput) {
    try {
      const result = await confirmSignUp(confirmSignUpData);
      return result;
    } catch (error) {
      console.error('Confirm sign up error:', error);
      throw error;
    }
  }

  async signIn(signInData: SignInInput) {
    try {
      const result = await signIn(signInData);
      const user = await getCurrentUser();
      this.currentUserSubject.next(user);
      await this.loadUserProfile();
      this.router.navigate(['/dashboard']);
      return result;
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  }

  async signOut() {
    try {
      await signOut();
      this.currentUserSubject.next(null);
      this.userProfileSubject.next(null);
      localStorage.setItem('isLoggedIn', 'false');
      localStorage.removeItem('username');
      this.usernameSignal.set(null);
      this.isLoggedInSignal.set(false);
      this.router.navigate(['/auth']);
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  }

  async loadUserProfile() {
    try {
      const attributes = await fetchUserAttributes();
      const user = await getCurrentUser();

      const profile: UserProfile = {
        username: user.username,
        email: attributes.email || '',
        firstName: attributes.given_name || '',
        lastName: attributes.family_name || '',
        birthdate: attributes.birthdate || '',
        profileImage: attributes.picture || ''
      };
      this.setUsername(attributes.given_name || user.username);

      this.userProfileSubject.next(profile);
    } catch (error) {
      console.error('Load profile error:', error);
    }
  }

  async updateProfile(profileData: Partial<UserProfile>) {
    try {
      await updateUserAttributes({
        userAttributes: {
          given_name: profileData.firstName || '',
          family_name: profileData.lastName || '',
          birthdate: profileData.birthdate || '',
          picture: profileData.profileImage || ''
        }
      });
      await this.loadUserProfile();
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }

  getUsername() {
    return this.usernameSignal;
  }

  isLoggedIn() {
    return this.isLoggedInSignal;
  }

  isAuthenticated(): Observable<boolean> {
    return new Observable(observer => {
      this.currentUser$.subscribe(user => {
        observer.next(!!user);
      });
    });
  }
}
