import { Component,EventEmitter,Output} from '@angular/core';
import { AuthService } from '../../auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  
@Output() success = new EventEmitter<{ token: string; role: 'ADMIN' | 'USER' }>();
@Output() requestRegister = new EventEmitter<void>();


  constructor(private authService: AuthService , private router: Router){}

  login(){
    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter your username and password.';
      return;
    }
    
//call backend
    this.authService.login(this.username,this.password)
    .subscribe({
      next: (token: string) => {
         this.authService.saveToken(token);
         
        const uname = this.username.trim().toLowerCase();
          const role: 'ADMIN' | 'USER' = (uname === 'admin') ? 'ADMIN' : 'USER';
          this.success.emit({ token, role });
        },
        error: () =>{
          this.errorMessage="Invalid username or password";
        }
    })
  }
  
goToRegister() {
    this.requestRegister.emit();
  }


  
  }

