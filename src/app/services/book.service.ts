import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Book } from '../shared/types/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private readonly api = 'https://my-json-server.typicode.com/JoaoGoncalves/biblio-api'
  private readonly http = inject(HttpClient)

  getBooks(params: HttpParams) {
    return this.http.get<Book[]>(`${this.api}/books`, { params })
  }

  getBook(id: number) {
    return this.http.get<Book>(`${this.api}/books/${id}`)
  }
}
