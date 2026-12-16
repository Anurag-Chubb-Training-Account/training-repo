import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Entered Error Interceptor');

  return next(req).pipe(

    catchError(err => {

      console.log('Error Interceptor caught an error');

      console.log('HTTP Status:', err.status);

      console.log('Error Message:', err.message);

      return throwError(() => err);

    })

  );

}; // what is the use of using this interceptor and removing the error handling from individual components?
//1st advantage is it does global error handling because it is not just defined at component level
//2nd advantage is it reduces repetitive error handling code in individual components
//3rd advantage is it centralizes error logging and management, making it easier to maintain and update
//4th advantage is it allows for consistent error responses and user notifications across the application