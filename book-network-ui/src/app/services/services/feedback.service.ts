import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { findAllFeedbacksByBook } from '../fn/feedback/find-all-feedbacks-by-book';
import { FindAllFeedbacksByBook$Params } from '../fn/feedback/find-all-feedbacks-by-book';
import { PageResponseFeedbackResponse } from '../models/page-response-feedback-response';
import { save } from '../fn/feedback/save';
import { Save$Params } from '../fn/feedback/save';

@Injectable({ providedIn: 'root' })
export class FeedbackService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  static readonly SavePath = '/feedback';

  save$Response(
    params: Save$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<number>> {
    return save(this.http, this.rootUrl, params, context);
  }

  save(params: Save$Params, context?: HttpContext): Observable<number> {
    return this.save$Response(params, context).pipe(
      map((r: StrictHttpResponse<number>): number => r.body)
    );
  }

  static readonly FindAllFeedbacksByBookPath = '/feedback/book/{book-id}';

  findAllFeedbacksByBook$Response(
    params: FindAllFeedbacksByBook$Params,
    context?: HttpContext
  ): Observable<StrictHttpResponse<PageResponseFeedbackResponse>> {
    return findAllFeedbacksByBook(this.http, this.rootUrl, params, context);
  }

  findAllFeedbacksByBook(
    params: FindAllFeedbacksByBook$Params,
    context?: HttpContext
  ): Observable<PageResponseFeedbackResponse> {
    return this.findAllFeedbacksByBook$Response(params, context).pipe(
      map(
        (
          r: StrictHttpResponse<PageResponseFeedbackResponse>
        ): PageResponseFeedbackResponse => r.body
      )
    );
  }
}
