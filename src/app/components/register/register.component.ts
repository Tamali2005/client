   import { Component } from '@angular/core';
   import { AuthService } from '../../services/auth.service';

   @Component({
       selector: 'app-register',
       templateUrl: './register.component.html',
       styleUrls: ['./register.component.css']
   })
   export class RegisterComponent {
       name: string = '';
       email: string = '';
       password: string = '';

       constructor(private authService: AuthService) { }

       register() {
           this.authService.register({ name: this.name, email: this.email, password: this.password }).subscribe(
               res => {
                   console.log('Registration successful', res);
               },
               err => {
                   console.error('Registration failed', err);
               }
           );
       }
   }
   