RxJS Interval, Subscription, Signals and OnDestroy – Line-by-Line Explanation
This code demonstrates how to create a counter using RxJS interval(), update the counter using Angular Signals, stop the counter using unsubscribe(), reset its value, and automatically clean up the subscription when the component is destroyed.
1. Import Statements
import { Component, signal, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';
- Component: Imported from Angular core to create an Angular component.
- signal: Used to create a reactive variable whose value can change and automatically update the HTML wherever it is used.
- OnDestroy: An Angular lifecycle interface that is used when we want to execute some code just before a component is destroyed.
- interval: An RxJS function that creates an Observable which emits sequential numbers at regular time intervals.
- Subscription: Represents the connection between an Observable and its subscriber. It allows us to stop receiving values using unsubscribe().
2. Component Decorator
@Component({
  selector: 'app-rxjs-demo7',
  imports: [],
  templateUrl: './rxjs-demo7.html',
  styleUrl: './rxjs-demo7.css'
})
- @Component: Decorator that tells Angular that this class represents a component.
- selector: 'app-rxjs-demo7': Defines the custom HTML tag used to display this component.
- imports: []: Specifies the other Angular components, directives or pipes that this component needs.
- templateUrl: Specifies the HTML file associated with this component.
- styleUrl: Specifies the CSS file associated with this component.
3. Component Class and OnDestroy
export class RxjsDemo7 implements OnDestroy {
- Defines a class named RxjsDemo7.
- export allows this class to be used by other parts of the application.
- implements OnDestroy indicates that this class implements Angular's OnDestroy lifecycle interface.
- This allows us to define the ngOnDestroy() method, which Angular calls when the component is destroyed.
Why do we need OnDestroy?

Suppose a component contains a running Observable that continuously produces values.

When we navigate away from that component, we should stop the Observable subscription to prevent unnecessary background operations and resource usage.

OnDestroy helps us perform this cleanup automatically.
4. Creating a Signal
counter = signal(0);
- counter: Name of the variable.
- signal(0): Creates a writable Angular Signal with an initial value of 0.
A Signal is a reactive variable. Whenever its value changes, Angular automatically updates the HTML wherever that Signal is being used.

For example, in the HTML:
<h2>Counter: {{ counter() }}</h2>
We use counter() to read the current value of the Signal.

To change its value, we use:
this.counter.set(5);
This changes the counter value to 5 and automatically updates the HTML.

Important:
- counter() → Reads the current value.
- counter.set(value) → Updates the current value.
5. Declaring the Subscription
subscription?: Subscription;
- Declares a variable named subscription.
- Its type is Subscription.
- It stores the Subscription object returned by interval().subscribe().
- ? means that this variable is optional and may initially be undefined.
We store the Subscription object because we need to access it later to stop the Observable using unsubscribe().
6. startCounter() Method
startCounter() {
- Defines a method named startCounter().
- This method is responsible for starting the counter.
- It can be called through a button click in the HTML file.
Step 1: Stop the Previous Subscription
this.subscription?.unsubscribe();
- Checks whether a previous Subscription exists.
- ?. is called optional chaining. It ensures that unsubscribe() is called only when the subscription exists.
- unsubscribe() cancels the previous subscription.
Why do we do this?

Suppose the user clicks the Start button multiple times.

Without this statement, multiple subscriptions could be created, resulting in multiple intervals running simultaneously.

By unsubscribing from the previous subscription before creating a new one, we ensure that only one counter runs at a time.
7. Using interval(1000)
this.subscription = interval(1000).subscribe(value => {
Let's understand each part.

interval(1000)
- interval() is an RxJS function that creates an Observable.
- It emits sequential numbers at regular intervals.
- 1000 represents 1000 milliseconds (1 second).
The Observable emits:
0
1
2
3
4
5
...
It emits the first value after one second and continues emitting values every second.

.subscribe()
- Subscribes to the Observable.
- Starts receiving the emitted values.
- The value parameter receives the current emitted number.
this.subscription =
- subscribe() returns a Subscription object.
- We store that object in this.subscription so that we can stop the counter later using unsubscribe().
8. Updating the Counter Signal
this.counter.set(value + 1);
- value represents the number emitted by the interval() Observable.
- value + 1 adds 1 to the emitted number.
- this.counter.set() updates the Angular Signal with the new value.
Why do we write value + 1 instead of just value?

Because interval(1000) starts emitting from 0.

We want our counter to start from 1 instead of 0.
Value emitted by interval	value + 1	Counter
0	0 + 1	1
1	1 + 1	2
2	2 + 1	3
3	3 + 1	4
4	4 + 1	5
Therefore, the counter displays 1, 2, 3, 4, 5, etc.

Important: Since we are updating a Signal, Angular automatically updates the HTML wherever counter() is used.
9. Displaying the Counter in Console
console.log('Counter:', this.counter());
- console.log() prints a message in the browser console.
- this.counter() reads the current value of the Signal.
- It displays the updated counter value.
Example output:
Counter: 1
Counter: 2
Counter: 3
Counter: 4
Counter: 5
Remember:
- this.counter.set(value) → Updates the Signal.
- this.counter() → Reads the current Signal value.
10. stopCounter() Method
stopCounter() {

    this.subscription?.unsubscribe();

    console.log('Subscription stopped');

}
This method is responsible for stopping the counter.

this.subscription?.unsubscribe()
- Checks whether a Subscription exists.
- Calls unsubscribe() to cancel the subscription.
- After unsubscribing, no more values are received from that subscription.
console.log('Subscription stopped')

- Prints a message in the browser console indicating that the subscription has been stopped.

Important: Unsubscribing stops the counter but does not reset its value.

For example, suppose the counter has reached 8 and we click Stop.

The counter remains at 8 until we start it again or reset it.

Also, unsubscribe() does not cause the Observable's complete callback to execute.
11. resetCounter() Method
resetCounter() {

    this.stopCounter();

    this.counter.set(0);

}
This method is responsible for stopping the counter and resetting its value to zero.

Step 1:
this.stopCounter();
- Calls the stopCounter() method.
- Unsubscribes from the running Observable.
- Stops the counter from increasing.
Step 2:
this.counter.set(0);
- Updates the Signal value to 0.
- Since counter is a Signal, Angular automatically updates the HTML.
For example, suppose the counter is currently 15.

When Reset is clicked:
1. The subscription is stopped.
2. The counter value is changed to 0.
3. The HTML displays 0.
12. Understanding the Comment Inside the Code
// Home (100 images)      Todays Deals   About Us   Contact Us
- This is simply a comment.
- It does not execute any code.
- It represents a hypothetical website containing sections such as Home, Today's Deals, About Us and Contact Us.
The next comment explains why component cleanup is important.
13. ngOnDestroy() Lifecycle Hook
ngOnDestroy() {
- ngOnDestroy() is an Angular lifecycle hook.
- Angular automatically calls this method just before destroying the component.
- We use it to perform cleanup operations, such as stopping subscriptions and clearing timers.
For example, when a user navigates away from this component, Angular may destroy it.

We should stop any running subscriptions so that they do not continue performing unnecessary work.
Step 1: Display a Message
console.log('Component is being destroyed');
- Prints a message in the browser console.
- Indicates that Angular is about to destroy the component.
Step 2: Stop the Subscription
this.stopCounter();
- Calls the stopCounter() method.
- Unsubscribes from the running Observable.
- Ensures that the counter stops when the component is destroyed.
Why is this important?

Suppose a user starts the counter and then navigates to another page.

Without cleanup, a subscription could continue running even though the component is no longer displayed.

Calling stopCounter() inside ngOnDestroy() ensures that the subscription is cancelled when the component is destroyed.

Note: The comment about unloading 100 images is an analogy for resource cleanup. The actual code here specifically stops the RxJS subscription; it does not manually unload 100 images.
14. Complete Code
import { Component, signal, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo7',
  imports: [],
  templateUrl: './rxjs-demo7.html',
  styleUrl: './rxjs-demo7.css'
})
export class RxjsDemo7 implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startCounter() {

    this.subscription?.unsubscribe();

    this.subscription = interval(1000).subscribe(value => {

      this.counter.set(value + 1);

      console.log('Counter:', this.counter());

    });

  }

  stopCounter() {

    this.subscription?.unsubscribe();

    console.log('Subscription stopped');

  }

  resetCounter() {

    this.stopCounter();

    this.counter.set(0);

  }

  // Home (100 images)      Todays Deals   About Us   Contact Us

  ngOnDestroy() {

    // unload all the 100 images and free up memory
    console.log('Component is being destroyed');

    this.stopCounter();

  }

}
15. Example HTML
<h2>Counter: {{ counter() }}</h2>

<button (click)="startCounter()">Start</button>

<button (click)="stopCounter()">Stop</button>

<button (click)="resetCounter()">Reset</button>
Here:
- counter() reads the current Signal value and displays it.
- Start calls startCounter() and begins increasing the counter.
- Stop calls stopCounter() and stops the counter.
- Reset calls resetCounter(), stops the counter and changes its value to zero.
16. Understanding the Execution Flow
When Start is clicked:
1. startCounter() is called.
2. Any previously running subscription is stopped.
3. interval(1000) creates an Observable that emits a number every second.
4. subscribe() starts listening to the Observable.
5. The returned Subscription object is stored in this.subscription.
6. The Observable emits 0 after one second.
7. value + 1 becomes 1.
8. this.counter.set(1) updates the Signal.
9. Angular automatically updates the HTML.
10. The same process repeats every second.
When Stop is clicked:
1. stopCounter() is called.
2. unsubscribe() cancels the Subscription.
3. The counter stops increasing.
4. The current counter value remains unchanged.
When Reset is clicked:
1. resetCounter() is called.
2. stopCounter() stops the Subscription.
3. this.counter.set(0) resets the counter to zero.
4. Angular updates the HTML to display 0.
When the component is destroyed:
1. Angular calls ngOnDestroy().
2. The message Component is being destroyed is printed.
3. stopCounter() is called.
4. The Subscription is cancelled.
5. The counter Observable stops running.
17. Important Concepts to Remember
Concept	Meaning
signal(0)	Creates a writable Signal with an initial value of 0.
counter()	Reads the current Signal value.
counter.set()	Updates the Signal value.
interval(1000)	Creates an Observable that emits sequential numbers every second.
subscribe()	Starts listening to an Observable.
Subscription	Represents the connection to an Observable.
unsubscribe()	Cancels the subscription.
OnDestroy	Angular lifecycle interface for component cleanup.
ngOnDestroy()	Lifecycle hook called just before a component is destroyed.
?.	Optional chaining operator.
18. Important Difference: Stop, Reset and Destroy
Operation	Stops subscription?	Resets counter?	When does it happen?
Start	Stops previous subscription first	Starts counting from 1	When Start is clicked
Stop	Yes	No	When Stop is clicked
Reset	Yes	Yes, to 0	When Reset is clicked
Destroy	Yes	No explicit reset	When Angular destroys the component
Main Takeaway: This example demonstrates how RxJS interval() generates values continuously, how Angular Signals update the UI automatically, how Subscription allows us to stop the Observable, and how ngOnDestroy() ensures that subscriptions are cleaned up when a component is destroyed.





interval is equivalent to new Obervable<number>?
Yes! interval() is a shortcut function provided by RxJS that creates and returns an Observable<number>.

Both can be used to create Observables, but their implementations are different.
1. Using interval()
let observable = interval(1000);
- Creates an Observable.
- Emits sequential numbers: 0, 1, 2, 3, 4...
- Emits the first value after 1 second.
- Continues emitting every second.
2. Using new Observable()
We can achieve similar behaviour manually:
let observable = new Observable<number>(subscriber => {

    let timer = setInterval(() => {
        subscriber.next(value++);
    }, 1000);

    return () => {
        clearInterval(timer);
    };

});
Here, you need to define the timer, emit values and provide cleanup logic yourself.
3. Comparison
interval()	new Observable()
Predefined RxJS function	Manually creates an Observable
Emits sequential numbers automatically	You decide what values to emit
Automatically handles its timer cleanup on unsubscription	You must provide cleanup when needed
Less code	More control
Remember:
interval(1000)
is an RxJS creation function that returns an Observable of numbers. It saves you from manually writing the timer and emission logic.

Both can be subscribed to using .subscribe().