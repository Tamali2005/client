   import { Component, OnInit } from '@angular/core';
   import { BookService } from '../../services/book.service';

   @Component({
       selector: 'app-book-search',
       templateUrl: './book-search.component.html',
       styleUrls: ['./book-search.component.css']
   })
   export class BookSearchComponent implements OnInit {
       books: any[] = [];

       constructor(private bookService: BookService) { }

       ngOnInit() {
           this.bookService.getBooks().subscribe(
               data => {
                   this.books = data;
               },
               err => {
                   console.error('Error fetching books', err);
               }
           );
       }
   }
   