This code demonstrates how an Observable emits multiple values, completes its execution normally, and uses the three subscription callbacks: next, error, and complete.
1. Import Statements
import { Component } from '@angular/core';
import { Observable } from 'rxjs';


- Component: Imported from Angular core to create an Angular component.
- Observable: Imported from RxJS to create an Observable that can emit multiple values over time.
2. Component Decorator
@Component({
  selector: 'app-rxjs-demo2',
  imports: [],
  templateUrl: './rxjs-demo2.html',
  styleUrl: './rxjs-demo2.css'
})


- @Component: Defines this class as an Angular component.
- selector: Specifies the custom HTML tag used to display this component.
- imports: Specifies other components, directives or pipes required by this component.
- templateUrl: Specifies the HTML file associated with the component.
- styleUrl: Specifies the CSS file associated with the component.
3. Component Class
export class RxjsDemo2 {


- Defines a class named RxjsDemo2.
- export allows this class to be used by other parts of the application.
4. startObservable() Method
startObservable() {


- Defines a method named startObservable().
- This method is responsible for creating and subscribing to the Observable.
- It can be called through a button click in the HTML file.
5. Creating the Observable
let observable = new Observable<number>(subscriber => {


Let's understand each part:
- let observable: Declares a variable named observable to store the Observable.
- new Observable(): Creates a new Observable.
- <number>: Specifies that the Observable will emit numeric values.
- subscriber: An object provided by RxJS that allows us to send values and notifications to subscribers.
- =>: Arrow function that defines what the Observable will do when someone subscribes to it.
Important: The code inside the Observable's callback does not execute immediately when the Observable is created. It executes when someone subscribes to it. This is called Lazy Execution.
6. Emitting Values Using subscriber.next()
subscriber.next(10);
subscriber.next(20);
subscriber.next(30);


- subscriber.next() is used to emit or send a value from the Observable to its subscribers.
- Each call sends one value.
- Here, the Observable emits three values: 10, 20 and 30.
- Whenever a value is emitted, the next callback inside subscribe() receives it.
The values are emitted in the same order in which they are written.
7. Completing the Observable
subscriber.complete();


- subscriber.complete() indicates that the Observable has finished emitting values normally.
- It sends a completion notification to the subscribers.
- After this statement, the Observable cannot emit any more values.
- The complete callback inside subscribe() gets executed.
Important: Once an Observable completes, it cannot emit any further values or send an error notification.
8. Subscribing to the Observable
observable.subscribe({


- subscribe() is used to subscribe to the Observable and receive its emitted values or notifications.
- Subscribing triggers the execution of the Observable.
- Here, we pass an object containing three callback methods: next, error and complete.
These three callbacks handle different types of notifications from the Observable.
9. next() Callback
next: value => {
    console.log('Received:', value);
},


- next executes whenever the Observable emits a new value using subscriber.next().
- value represents the current value received from the Observable.
- console.log() displays the received value in the browser console.
Since our Observable emits three values, this callback executes three times.

Output:
Received: 10
Received: 20
Received: 30


10. error() Callback
error: err => {
    console.log('Error:', err);
},


- error executes when the Observable encounters an error and sends it using subscriber.error().
- err contains information about the error.
- console.log() displays the error in the browser console.
Important: Our current Observable does not call subscriber.error(), so this callback will not execute.
11. complete() Callback
complete: () => {
    console.log('Execution completed');
}


- complete executes when the Observable finishes emitting values normally using subscriber.complete().
- It indicates that the Observable has successfully finished its execution.
- Here, it prints Execution completed in the browser console.
Since our Observable calls subscriber.complete(), this callback executes.

12. Complete Code
import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo2',
  imports: [],
  templateUrl: './rxjs-demo2.html',
  styleUrl: './rxjs-demo2.css'
})
export class RxjsDemo2 {

  startObservable() {

    let observable = new Observable<number>(subscriber => {

      subscriber.next(10);
      subscriber.next(20);
      subscriber.next(30);

      subscriber.complete();

    });

    observable.subscribe({

      next: value => {
        console.log('Received:', value);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Execution completed');
      }

    });

  }

}


13. Output in Browser Console
Received: 10
Received: 20
Received: 30
Execution completed


Notice that Error: is not printed because no error occurs.
14. Understanding the Execution Flow
1. First, the startObservable() method is called.
2. An Observable is created and stored in the observable variable.
3. The Observable's callback does not execute immediately because Observables use lazy execution.
4. observable.subscribe() is called, which triggers the Observable's execution.
5. subscriber.next(10) emits the first value.
6. The next callback receives 10 and prints it.
7. subscriber.next(20) emits the second value.
8. The next callback receives 20 and prints it.
9. subscriber.next(30) emits the third value.
10. The next callback receives 30 and prints it.
11. subscriber.complete() indicates that the Observable has finished normally.
12. The complete callback executes and prints Execution completed.
13. The Observable terminates.

15. Does the parameter have to be named subscriber?
No! You can give it any valid variable name.

For example, all three versions below are valid:

Example 1:
let observable = new Observable<number>(subscriber => {
    subscriber.next(10);
    subscriber.next(20);
});


Example 2:
let observable = new Observable<number>(observer => {
    observer.next(10);
    observer.next(20);
});


Example 3:
let observable = new Observable<number>(abc => {
    abc.next(10);
    abc.next(20);
});


All three work exactly the same way.

Why?
- subscriber, observer and abc are simply parameter names.
- They refer to the object provided by RxJS when the Observable is subscribed to.
- You can choose any valid name, but subscriber or observer is more meaningful and easier to understand.
Remember: subscriber is not a reserved keyword in JavaScript or TypeScript.

16. Why is a Subscription object not explicitly created here?
Look at this line:
observable.subscribe({
    next: value => {
        console.log('Received:', value);
    },

    error: err => {
        console.log('Error:', err);
    },

    complete: () => {
        console.log('Execution completed');
    }
});


Notice that we have not written:
let subscription = ...


Does that mean a Subscription object is not created?

No! A Subscription object is still created internally and returned by subscribe(). We are simply not storing it in a variable.

For example, the above code can also be written as:
let subscription = observable.subscribe({

    next: value => {
        console.log('Received:', value);
    },

    error: err => {
        console.log('Error:', err);
    },

    complete: () => {
        console.log('Execution completed');
    }

});


Now, the returned Subscription object is stored in the subscription variable.

We can use it to unsubscribe:
subscription.unsubscribe();


So why don't we need it in this example?
Because our Observable:
1. Emits 10, 20 and 30.
2. Calls subscriber.complete().
3. Terminates automatically.
Since the Observable completes on its own, we do not need to manually unsubscribe from it.

Also, this Observable executes synchronously, meaning all three values and the completion notification are delivered immediately during the subscribe() call.

By the time subscribe() returns, the subscription is already closed.
When do we need to store a Subscription object?
Consider an Observable that continuously generates values:
let observable = new Observable<number>(subscriber => {

    let timer = setInterval(() => {
        subscriber.next(Math.random());
    }, 1000);

    return () => {
        clearInterval(timer);
    };

});


Here, the Observable keeps running every second.

Therefore, we store the Subscription object:
let subscription = observable.subscribe(value => {
    console.log(value);
});


Later, we can stop it using:
subscription.unsubscribe();


This cancels the subscription and triggers the cleanup function, which stops the interval.

17. Important Concepts to Remember
Concept	Meaning
Observable	A source that can emit multiple values over time.
new Observable()	Creates an Observable.
subscriber	Parameter that receives the subscriber object provided by RxJS.
subscriber.next()	Emits a value to subscribers.
subscriber.error()	Sends an error notification and terminates the Observable.
subscriber.complete()	Signals that the Observable has finished normally.
subscribe()	Listens to the Observable and triggers its execution.
Subscription	Represents the connection to an Observable.
unsubscribe()	Cancels the subscription.
Lazy Execution	The Observable starts executing only when someone subscribes to it.

Main Takeaway:

An Observable can emit multiple values using subscriber.next(). It can terminate normally using subscriber.complete() or terminate due to an error using subscriber.error(). The subscribe() method returns a Subscription object, but storing it in a variable is only necessary when we need to access it later, such as to unsubscribe manually.