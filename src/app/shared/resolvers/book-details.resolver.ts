import { ResolveFn } from '@angular/router';
import { Book } from '../types/book';
import { BookService } from '../../services/book.service';
import { inject } from '@angular/core';

export const bookDetailsResolver: ResolveFn<Book> = (route, state) => {
  const bookService = inject(BookService)
  const id = +(route.paramMap.get('id') ?? 0)
  return bookService.getBook(id);
};
