What is mergeMap?
mergeMap is an RxJS operator that subscribes to a new Observable whenever a new value is emitted and allows multiple inner Observables to execute concurrently without cancelling previous ones.

Difference between switchMap and mergeMap

switchMap	                                            mergeMap
Switches to the latest Observable.	                    Subscribes to every new Observable.
Unsubscribes from the previous inner Observable.	    Does not cancel previous inner Observables.
Only the latest active request is considered.	        Multiple requests can execute simultaneously.
Useful when only the latest result matters.	            Useful when all results are needed.

In your code
With switchMap:
- If you search for User 1 and then User 2, the previous request's subscription is cancelled.
- The latest request (User 2) remains active.
With mergeMap:
- If you search for User 1 and then User 2, both requests remain active.
- Both responses are received, regardless of which request finishes first.
- Your users Signal stores both results.
Remember:
- switchMap → Cancels previous inner subscriptions and switches to the latest.
- mergeMap → Keeps previous inner subscriptions active and processes multiple requests concurrently.



mergeMap(id =>
  this.userService.getUserById(id).pipe(
    catchError(err => {
      console.log('API Error:', err);
      return EMPTY;
    })
  )
)
1. mergeMap(id => ...)
- Receives the ID emitted by searchSubject.
- Creates a new inner Observable for each emitted ID.
- Allows multiple inner Observables to execute concurrently without cancelling previous ones.
2. this.userService.getUserById(id)
- Calls the service method with the received ID.
- Returns an Observable containing the API response.
3. .pipe(catchError(...))
- Applies error handling to the API Observable.
- Handles errors occurring during the API request.
4. catchError(err => { ... })
- Receives the error if the API request fails.
- console.log() displays the error in the console.
5. return EMPTY;
- Returns an Observable that completes immediately without emitting any value.
- Prevents the error from terminating the entire mergeMap stream.
In short: mergeMap handles multiple API requests concurrently, while catchError handles individual request errors and EMPTY allows the overall stream to continue.
why not of(null) like the switchmap example
The difference is what happens after an API error.
of(null)	EMPTY
Emits null as a value.	Does not emit any value.
Triggers the subscribe() callback with null.	Does not trigger the subscribe() callback.
Then completes.	Completes immediately.
In your switchMap example
catchError(() => of(null))
Returns null when an API request fails.

Therefore, subscribe() executes with data = null, and:
this.user.set(data);
sets the Signal to null.
In your mergeMap example
catchError(err => {
  console.log('API Error:', err);
  return EMPTY;
})
- Logs the API error.
- Returns EMPTY, so no value is passed to subscribe().
- The users Signal is not updated for that failed request.
Why use EMPTY here?

Because users is an array of successful user responses. We don't want to add null to that array when an API request fails.

Remember:
- of(null) → Emits null to subscribe.
- EMPTY → Completes without emitting anything.