import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs/internal/operators/tap';

export const performanceInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = Date.now();

  return next(req).pipe(
    tap(event => {
      if(event instanceof HttpResponse) {
        const endTime = Date.now();
        const duration = endTime - startTime;
        console.log(`${req.method} ${req.urlWithParams} completed in ${duration} ms.`);
      }
    })
  );
};
