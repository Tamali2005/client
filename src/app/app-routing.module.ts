   import { NgModule } from '@angular/core';
   import { RouterModule, Routes } from '@angular/router';
   import { LoginComponent } from './components/login/login.component';
   import { RegisterComponent } from './components/register/register.component';
   import { BookSearchComponent } from './components/book-search/book-search.component';
   import { AdminComponent } from './components/admin/admin.component';

   const routes: Routes = [
       { path: 'login', component: LoginComponent },
       { path: 'register', component: RegisterComponent },
       { path: 'books', component: BookSearchComponent },
       { path: 'admin', component: AdminComponent },
       { path: '', redirectTo: '/login', pathMatch: 'full' },
   ];

   @NgModule({
       imports: [RouterModule.forRoot(routes)],
       exports: [RouterModule]
   })
   export class AppRoutingModule { }
   