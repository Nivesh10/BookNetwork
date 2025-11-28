import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { approveReturnBorrowedBook } from '../fn/book/approve-return-borrowed-book';
import { ApproveReturnBorrowedBook$Params } from '../fn/book/approve-return-borrowed-book';
import { BookResponse } from '../models/book-response';
import { borrowBook } from '../fn/book/borrow-book';
import { BorrowBook$Params } from '../fn/book/borrow-book';
import { findAllBooks } from '../fn/book/find-all-books';
import { FindAllBooks$Params } from '../fn/book/find-all-books';
import { findAllBooksByOwner } from '../fn/book/find-all-books-by-owner';
import { FindAllBooksByOwner$Params } from '../fn/book/find-all-books-by-owner';
import { findAllBorrowedBooks } from '../fn/book/find-all-borrowed-books';
import { FindAllBorrowedBooks$Params } from '../fn/book/find-all-borrowed-books';
import { findAllReturnedBooks } from '../fn/book/find-all-returned-books';
import { FindAllReturnedBooks$Params } from '../fn/book/find-all-returned-books';
import { findById } from '../fn/book/find-by-id';
import { FindById$Params } from '../fn/book/find-by-id';
import { PageResponseBookResponse } from '../models/page-response-book-response';
import { PageResponseBorrowedBookResponse } from '../models/page-response-borrowed-book-response';
import { returnBorrowedBook } from '../fn/book/return-borrowed-book';
import { ReturnBorrowedBook$Params } from '../fn/book/return-borrowed-book';
import { saveBook } from '../fn/book/save-book';
import { SaveBook$Params } from '../fn/book/save-book';
import { updateArchivedStatus } from '../fn/book/update-archived-status';
import { UpdateArchivedStatus$Params } from '../fn/book/update-archived-status';
import { updateShareableStatus } from '../fn/book/update-shareable-status';
import { UpdateShareableStatus$Params } from '../fn/book/update-shareable-status';
import { uploadBookCoverPicture } from '../fn/book/upload-book-cover-picture';
import { UploadBookCoverPicture$Params } from '../fn/book/upload-book-cover-picture';

@Injectable({ providedIn: 'root' })
export class BookService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  static readonly FindAllBooksPath = '/books';

  findAllBooks$Response(
    params?: FindAllBooks$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<PageResponseBookResponse>> {
    return findAllBooks(this.http, this.rootUrl, params, context);
  }

  findAllBooks(
    params?: FindAllBooks$Params,
    context?: HttpContext
  ): Observable<PageResponseBookResponse> {
    return this.findAllBooks$Response(params, context).pipe(
      map(
        (
          r: StrictHttpResponse<PageResponseBookResponse>
        ): PageResponseBookResponse => r.body
      )
    );
  }

  static readonly SaveBookPath = '/books';

  saveBook$Response(
    params?: SaveBook$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<number>> {
    return saveBook(this.http, this.rootUrl, params, context);
  }

  saveBook(
    params?: SaveBook$Params,
    context?: HttpContext
  ): Observable<number> {
    return this.saveBook$Response(params, context).pipe(
      map((r: StrictHttpResponse<number>): number => r.body)
    );
  }

  static readonly UploadBookCoverPicturePath = '/books/cover/{book-id}';

  uploadBookCoverPicture$Response(
    params: UploadBookCoverPicture$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<{}>> {
    return uploadBookCoverPicture(this.http, this.rootUrl, params, context);
  }

  uploadBookCoverPicture(
    params: UploadBookCoverPicture$Params,
    context?: HttpContext
  ): Observable<{}> {
    return this.uploadBookCoverPicture$Response(params, context).pipe(
      map((r: StrictHttpResponse<{}>): {} => r.body)
    );
  }

  static readonly BorrowBookPath = '/books/borrowed/{book-id}';

  borrowBook$Response(
    params: BorrowBook$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<number>> {
    return borrowBook(this.http, this.rootUrl, params, context);
  }

  borrowBook(
    params: BorrowBook$Params,
    context?: HttpContext
  ): Observable<number> {
    return this.borrowBook$Response(params, context).pipe(
      map((r: StrictHttpResponse<number>): number => r.body)
    );
  }

  static readonly UpdateShareableStatusPath = '/books/shareable/{book-id}';

  updateShareableStatus$Response(
    params: UpdateShareableStatus$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<number>> {
    return updateShareableStatus(this.http, this.rootUrl, params, context);
  }

  updateShareableStatus(
    params: UpdateShareableStatus$Params,
    context?: HttpContext
  ): Observable<number> {
    return this.updateShareableStatus$Response(params, context).pipe(
      map((r: StrictHttpResponse<number>): number => r.body)
    );
  }

  static readonly ReturnBorrowedBookPath = '/books/borrow/return/{book-id}';

  returnBorrowedBook$Response(
    params: ReturnBorrowedBook$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<number>> {
    return returnBorrowedBook(this.http, this.rootUrl, params, context);
  }

  returnBorrowedBook(
    params: ReturnBorrowedBook$Params,
    context?: HttpContext
  ): Observable<number> {
    return this.returnBorrowedBook$Response(params, context).pipe(
      map((r: StrictHttpResponse<number>): number => r.body)
    );
  }

  /** Path part for operation `approveReturnBorrowedBook()` */
  static readonly ApproveReturnBorrowedBookPath =
    '/books/borrow/return/approve/{book-id}';

  approveReturnBorrowedBook$Response(
    params: ApproveReturnBorrowedBook$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<number>> {
    return approveReturnBorrowedBook(this.http, this.rootUrl, params, context);
  }

  approveReturnBorrowedBook(
    params: ApproveReturnBorrowedBook$Params,
    context?: HttpContext
  ): Observable<number> {
    return this.approveReturnBorrowedBook$Response(params, context).pipe(
      map((r: StrictHttpResponse<number>): number => r.body)
    );
  }

  static readonly UpdateArchivedStatusPath = '/books/archived/{book-id}';

  updateArchivedStatus$Response(
    params: UpdateArchivedStatus$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<number>> {
    return updateArchivedStatus(this.http, this.rootUrl, params, context);
  }

  updateArchivedStatus(
    params: UpdateArchivedStatus$Params,
    context?: HttpContext
  ): Observable<number> {
    return this.updateArchivedStatus$Response(params, context).pipe(
      map((r: StrictHttpResponse<number>): number => r.body)
    );
  }

  /** Path part for operation `findById()` */
  static readonly FindByIdPath = '/books/{book-id}';

  findById$Response(
    params: FindById$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<BookResponse>> {
    return findById(this.http, this.rootUrl, params, context);
  }

  findById(
    params: FindById$Params,
    context?: HttpContext
  ): Observable<BookResponse> {
    return this.findById$Response(params, context).pipe(
      map((r: StrictHttpResponse<BookResponse>): BookResponse => r.body)
    );
  }

  static readonly FindAllReturnedBooksPath = '/books/returned';

  findAllReturnedBooks$Response(
    params?: FindAllReturnedBooks$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<PageResponseBorrowedBookResponse>> {
    return findAllReturnedBooks(this.http, this.rootUrl, params, context);
  }

  findAllReturnedBooks(
    params?: FindAllReturnedBooks$Params,
    context?: HttpContext
  ): Observable<PageResponseBorrowedBookResponse> {
    return this.findAllReturnedBooks$Response(params, context).pipe(
      map(
        (
          r: StrictHttpResponse<PageResponseBorrowedBookResponse>
        ): PageResponseBorrowedBookResponse => r.body
      )
    );
  }

  static readonly FindAllBooksByOwnerPath = '/books/owner';

  findAllBooksByOwner$Response(
    params?: FindAllBooksByOwner$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<PageResponseBookResponse>> {
    return findAllBooksByOwner(this.http, this.rootUrl, params, context);
  }

  findAllBooksByOwner(
    params?: FindAllBooksByOwner$Params,
    context?: HttpContext
  ): Observable<PageResponseBookResponse> {
    return this.findAllBooksByOwner$Response(params, context).pipe(
      map(
        (
          r: StrictHttpResponse<PageResponseBookResponse>
        ): PageResponseBookResponse => r.body
      )
    );
  }

  static readonly FindAllBorrowedBooksPath = '/books/borrowed';

  findAllBorrowedBooks$Response(
    params?: FindAllBorrowedBooks$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<PageResponseBorrowedBookResponse>> {
    return findAllBorrowedBooks(this.http, this.rootUrl, params, context);
  }

  findAllBorrowedBooks(
    params?: FindAllBorrowedBooks$Params,
    context?: HttpContext
  ): Observable<PageResponseBorrowedBookResponse> {
    return this.findAllBorrowedBooks$Response(params, context).pipe(
      map(
        (
          r: StrictHttpResponse<PageResponseBorrowedBookResponse>
        ): PageResponseBorrowedBookResponse => r.body
      )
    );
  }
}
