import { Component, inject } from '@angular/core';
import { BookService } from '../../../services/book.service';
import { Book } from '../../../shared/types/book';
import { filter, find, map, Observable, tap } from 'rxjs';
import { AsyncPipe, NgFor } from '@angular/common';
import { RouterLink } from "@angular/router";
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-book-list',
  imports: [NgFor, AsyncPipe, RouterLink],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css'
})
export class BookListComponent {
  params = new HttpParams()
  bookService = inject(BookService)
  books: Observable<Book[]>;

  constructor() {
    this.books = this.bookService.getBooks(this.params)
  }

  getAll() {
    this.books = this.bookService.getBooks(this.params)
  }

  filter(type?: string) {
    if (type) {
      this.params = this.params.set('alreadyRead', type)

      this.books = this.bookService.getBooks(this.params)
      return;
    }

    this.params = new HttpParams()
    this.books = this.bookService.getBooks(this.params)

  }

  deleteBook(id: number){
    this.books = this.books.pipe(
      map(book => book.filter(b => b.id != id))
    )
  }
}
