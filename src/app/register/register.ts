import { Component , EventEmitter,Output} from '@angular/core';
import { AuthService } from '../../auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  username = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';

   @Output() success = new EventEmitter<{ message: string }>();

    constructor(private authService: AuthService) {}

  register() {

    if (!this.username || !this.password || !this.confirmPassword) {
    this.errorMessage = 'All fields are required.';
    this.successMessage = '';
    return;
  }
  if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      this.successMessage = '';
      return;
    }
    //call backend
    this.authService.register(this.username, this.password)
      .subscribe({
        next: () => {
          // clear local errors, show info locally if you want
          this.errorMessage = '';
          this.successMessage ='Account created! Please login';
          //notify parent → it will switch to the Login tab
          this.success.emit({ message: 'registered' });
        },
        error: (err) => {
          console.log('REGISTER ERROR', err);
          this.errorMessage = (typeof err?.error === 'string' && err.error) ||
          'registration failed. Try another username.';
          this.successMessage = '';
        }
      });

  }
}
