import { Component,OnInit } from '@angular/core';
import { AgenceService,Agence } from '../agence.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Login } from '../login/login';
import { AuthService } from '../../auth.service';
import { Register } from '../register/register';

@Component({
  selector: 'app-agence',
  imports: [FormsModule, CommonModule,Login,Register],
  templateUrl: './agence.html',
  styleUrl: './agence.css',
})

export class agence implements OnInit{
  showLoginPopup = true;  // ← SHOW LOGIN POPUP WHEN PAGE OPENS
  activeTab:'login'|'register'='login';
  currentYear = new Date().getFullYear();
  isAdmin=false;
  

      agences: Agence[]=[];

      newAgence: Agence={
        nom:'',
        ville: ''
      };

      // For editing existing agence
      editAgence: Agence = { id: 0, nom: '', ville: '' };

      constructor(private agenceService: AgenceService, private authService: AuthService) {}

      ngOnInit() {
          
    const hasToken = !!localStorage.getItem('token');
    this.showLoginPopup = !hasToken;


    const role = this.authService.getRole?.() || localStorage.getItem('role');
    this.isAdmin = role === 'ADMIN';


         
      
    if (hasToken) this.loadAgences();

    }
    
    onLoginSuccess(evt: { token: string; role: 'ADMIN' | 'USER' }) {
    // store auth
    localStorage.setItem('token', evt.token);
    localStorage.setItem('role', evt.role);

    this.isAdmin = evt.role === 'ADMIN';
    this.showLoginPopup = false;

    this.loadAgences();

    }

    
 onRegisterSuccess(evt: { message: string }) {
    // Go back to login tab after successful register
    this.activeTab = 'login';
  }


      get isLoggedIn(): boolean {
          return !!this.authService.getToken();
        }
      

      logout(){
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        this.showLoginPopup = true; 
        this.isAdmin = false; 
        this.activeTab='login';
        this.editAgence = { id: 0, nom: '', ville: '' }; // reset edit 

      }

      // GET all agences
    loadAgences() {
      this.agenceService.getAll().subscribe(data => {
          this.agences = data; // backend has data
        });
      }

      // POST new agence
    addAgence() {
      if (!this.newAgence.nom || !this.newAgence.ville) return;

      this.agenceService.add(this.newAgence).subscribe(() => {
        this.newAgence = { nom: '', ville: '' };
        this.loadAgences();
      });
    }
    // DELETE agence
    deleteAgence(id: number) {
      this.agenceService.delete(id).subscribe(() => {
        this.loadAgences();
      });
    }  

     // Prepare agence for editing
      startEdit(agence: Agence) {
        this.editAgence = { ...agence }; // copy values
      }

      // PUT update agence
    updateAgence() {
      if (!this.editAgence.id) return;
    
      this.agenceService.update(this.editAgence.id, this.editAgence)
      .subscribe(() => {
        this.editAgence = { id: 0, nom: '', ville: '' };
        this.loadAgences();
      });
      
    }

      
    // Cancel editing
      cancelEdit() {
        this.editAgence = { id: 0, nom: '', ville: '' };
      }




}

