// src/app/components/profile/profile.component.ts
import {Component, Input, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import {AuthService, UserProfile} from '../../services/auth.service';
import {StorageService} from '../../services/storage.service';
import {from, Observable} from "rxjs";

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

    private keyCache = new Map<string, { url: string, timestamp: number }>();
    private cacheTimeout = 60 * 60 * 1000; // 5 minutes

    profileForm: FormGroup;
    userProfile: UserProfile | null = null;
    selectedFile: File | null = null;
    previewUrl: string | null = null;
    loading = false;
    uploading = false;
    error = '';
    success = '';
    progress = 0;
    status: 'idle' | 'uploading' | 'processing1' | 'processing2' | 'completed' = 'idle';
    imageUrl: string | null = null;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private storageService: StorageService
    ) {
        this.profileForm = this.fb.group({
            firstName: ['', [Validators.required]],
            lastName: ['', [Validators.required]],
            email: [{value: '', disabled: true}],
            birthdate: ['']
        });
    }

    ngOnInit() {
        this.authService.userProfile$.subscribe(profile => {
            if (profile) {
                this.userProfile = profile;
                this.profileForm.patchValue({
                    firstName: profile.firstName,
                    lastName: profile.lastName,
                    email: profile.email,
                    birthdate: profile.birthdate
                });

                console.log("profileImage " + this.userProfile.profileImage)

                if (this.userProfile.profileImage) {
                    this.storageService.getImageUrl(this.userProfile.profileImage)
                        .then(url => {
                            this.previewUrl = url;
                        })
                        .catch(error => {
                            console.error('Error getting cached image URL', error);
                        });
                } else {
                    this.previewUrl = '/assets/default-avatar.png';
                }

                console.log("Preview URL " + this.previewUrl);
            }
        });
    }

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                this.error = 'Please select an image file';
                return;
            }

            // Validate file size (5MB max)
            if (file.size > 5 * 1024 * 1024) {
                this.error = 'File size must be less than 5MB';
                return;
            }

            this.selectedFile = file;
            this.error = '';

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                this.previewUrl = e.target?.result as string;
                this.simulateUploadAndProcessing();
            };
            reader.readAsDataURL(file);
        }
    }

    simulateUploadAndProcessing() {
        this.progress = 0;
        this.status = 'uploading';

        // Simulate 2s upload
        const uploadDuration = 2000;
        const interval = setInterval(() => {
            this.progress += 5;
            if (this.progress >= 100) {
                clearInterval(interval);
                this.status = 'processing1';
                this.progress = 0;
                this.simulateFirstProcess();
            }
        }, uploadDuration / 20);
    }

    simulateFirstProcess() {
        // Simulate 5 min as 5s
        const process1Duration = 5000;
        const interval = setInterval(() => {
            this.progress += 5;
            if (this.progress >= 100) {
                clearInterval(interval);
                this.status = 'processing2';
                this.progress = 0;
                this.simulateSecondProcess();
            }
        }, process1Duration / 20);
    }

    simulateSecondProcess() {
        // Simulate 2 min as 2s
        const process2Duration = 2000;
        const interval = setInterval(() => {
            this.progress += 10;
            if (this.progress >= 100) {
                clearInterval(interval);
                this.status = 'completed';
            }
        }, process2Duration / 10);
    }

    getStatusLabel(): string {
        switch (this.status) {
            case 'uploading':
                return 'Uploading...';
            case 'processing1':
                return 'Processing Stage 1 (5 min simulated)...';
            case 'processing2':
                return 'Processing Stage 2 (2 min simulated)...';
            case 'completed':
                return 'Completed ✅';
            default:
                return 'Idle';
        }
    }

    async uploadProfileImage() {
        if (!this.selectedFile || !this.userProfile) return;

        this.uploading = true;
        this.error = '';

        try {
            const key = `profile-images/${this.userProfile.username}/${Date.now()}-${this.selectedFile.name}`;
            console.log(this.userProfile.username + " And " + this.userProfile.username)

            this.imageUrl = await this.storageService.uploadFile(this.selectedFile, key);

            console.log(this.imageUrl);

            const formValue = this.profileForm.value;
            await this.authService.updateProfile({
                firstName: formValue.firstName,
                lastName: formValue.lastName,
                birthdate: formValue.birthdate,
                profileImage: this.imageUrl || '/assets/default-avatar.png'
            });
            if (this.imageUrl) {
                this.previewUrl = await this.storageService.getCachedImageUrl(this.imageUrl);
            }


            this.success = 'Profile image updated successfully!';
            this.selectedFile = null;

            console.log("uploadProfileImage profileImage" + this.userProfile.profileImage);

            setTimeout(() => {
                this.success = '';
            }, 3000);
        } catch (error: any) {
            this.error = error.message || 'Failed to upload image';
        } finally {
            this.uploading = false;
        }
    }

    async onSubmit() {
        if (this.profileForm.invalid) return;

        this.loading = true;
        this.error = '';

        try {
            const formValue = this.profileForm.value;

            await this.authService.updateProfile({
                firstName: formValue.firstName,
                lastName: formValue.lastName,
                birthdate: formValue.birthdate,
                profileImage: this.imageUrl || '/assets/default-avatar.png'
            });
            this.success = 'Profile updated successfully!';
            setTimeout(() => {
                this.success = '';
            }, 3000);
        } catch (error: any) {
            this.error = error.message || 'Failed to update profile';
        } finally {
            this.loading = false;
        }
    }

    removeProfileImage() {
        this.previewUrl = null;
        this.selectedFile = null;
        // You could also remove from storage here
    }
}
