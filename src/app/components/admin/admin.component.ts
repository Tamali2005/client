    import { Component } from '@angular/core';
    import { BookService } from '../../services/book.service';

    @Component({
        selector: 'app-admin',
        templateUrl: './admin.component.html',
        styleUrls: ['./admin.component.css']
    })
    export class AdminComponent {
        newBook: any = {};

        constructor(private bookService: BookService) { }

        addBook() {
            this.bookService.addBook(this.newBook).subscribe(
                res => {
                    console.log('Book added', res);
                },
                err => {
                    console.error('Error adding book', err);
                }
            );
        }
    }
    