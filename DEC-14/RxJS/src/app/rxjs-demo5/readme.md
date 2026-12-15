# RxJS Observable – Error Handling (Line-by-Line Explanation)

This code demonstrates how an Observable emits multiple values and how it handles an error using `subscriber.error()`. It also explains the three subscription callbacks: `next`, `error`, and `complete`.

## 1. Import Statements

```typescript
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
```

- `Component`: Imported from Angular core to create an Angular component.
- `Observable`: Imported from RxJS. It is used to create an Observable that can emit multiple values over time.

## 2. Component Decorator

```typescript
@Component({
  selector: 'app-rxjs-demo5',
  imports: [],
  templateUrl: './rxjs-demo5.html',
  styleUrl: './rxjs-demo5.css'
})
```

- `@Component`: Decorator that tells Angular that this class represents a component.
- `selector: 'app-rxjs-demo5'`: Defines the custom HTML tag used to display this component.
- `imports: []`: Specifies the other Angular components, directives, or pipes that this component needs.
- `templateUrl`: Specifies the HTML file associated with this component.
- `styleUrl`: Specifies the CSS file associated with this component.

## 3. Component Class

```typescript
export class RxjsDemo5 {
```

- Defines a class named `RxjsDemo5`.
- `export` allows this class to be used in other parts of the application.
- All the component's properties and methods are defined inside this class.

## 4. startObservable() Method

```typescript
startObservable() {
```

- Defines a method named `startObservable()`.
- This method is responsible for creating and subscribing to the Observable.
- It executes when the method is called, for example, through a button click in the HTML file.

## 5. Creating the Observable

```typescript
let observable = new Observable<number>(subscriber => {
```

- `let observable`: Declares a variable named `observable` to store the Observable.
- `new Observable()`: Creates a new Observable.
- `<number>`: Specifies that the Observable will emit numeric values.
- `subscriber`: An object provided by RxJS that allows us to send values and notifications to subscribers.
- `=>`: Arrow function that defines what the Observable will do when someone subscribes to it.

**Important:** The code inside the Observable's callback does not execute immediately when the Observable is created. It executes when someone subscribes to it. This is called Lazy Execution.

## 6. Emitting Values Using subscriber.next()

```typescript
subscriber.next(1500);
subscriber.next(1550);
subscriber.next(1480);
```

- `subscriber.next()` is used to emit or send a value from the Observable to its subscribers.
- Each call sends one value.
- Here, the Observable emits three stock prices: 1500, 1550 and 1480.
- Whenever a value is emitted, the `next` callback inside `subscribe()` receives it.

The values are emitted in the same order in which they are written.

## 7. Generating an Error

```typescript
subscriber.error('Connection to server lost');
```

- `subscriber.error()` is used to send an error notification from the Observable.
- Here, it sends the error message `'Connection to server lost'`.
- When this statement executes, the Observable terminates because of the error.
- The error is received by the `error` callback inside `subscribe()`.

**Important:** Once an Observable encounters an error, it cannot emit any more values or send a completion notification.

## 8. Subscribing to the Observable

```typescript
observable.subscribe({
```

- `subscribe()` is used to subscribe to the Observable and receive its emitted values or notifications.
- Subscribing triggers the execution of the Observable.
- Here, we are passing an object containing three callback methods: `next`, `error` and `complete`.

These three callbacks handle different types of notifications from the Observable.

## 9. next() Callback

```typescript
next: price => {
    console.log('Current stock price:', price);
},
```

- `next` executes whenever the Observable emits a new value using `subscriber.next()`.
- `price` represents the current value received from the Observable.
- `console.log()` displays the received stock price in the browser console.

Since our Observable emits three values, this callback executes three times.

Example output:

```text
Current stock price: 1500
Current stock price: 1550
Current stock price: 1480
```

## 10. error() Callback

```typescript
error: err => {
    console.log('Connection failed:', err);
},
```

- `error` executes when the Observable sends an error using `subscriber.error()`.
- `err` contains the error information received from the Observable.
- `console.log()` displays the error message in the browser console.

In our example, the Observable sends:

```typescript
subscriber.error('Connection to server lost');
```

Therefore, the output is:

```text
Connection failed: Connection to server lost
```

**Important:** Once the error callback executes, the Observable is terminated. It cannot emit any more values.

## 11. complete() Callback

```typescript
complete: () => {
    console.log('Market closed');
}
```

- `complete` executes when the Observable finishes emitting values normally using `subscriber.complete()`.
- It indicates that the Observable has successfully finished its execution.
- Here, it would print `Market closed` in the browser console.

**Important:** In our current example, `subscriber.complete()` is never called.

Instead, `subscriber.error()` is called. Therefore, the `complete` callback will NOT execute.

An Observable terminates with either an error notification or a completion notification, not both.

---

## 12. Complete Code

```typescript
import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo5',
  imports: [],
  templateUrl: './rxjs-demo5.html',
  styleUrl: './rxjs-demo5.css'
})
export class RxjsDemo5 {

  startObservable() {

    let observable = new Observable<number>(subscriber => {

      subscriber.next(1500);
      subscriber.next(1550);
      subscriber.next(1480);

      subscriber.error('Connection to server lost');

    });

    observable.subscribe({

      next: price => {
        console.log('Current stock price:', price);
      },

      error: err => {
        console.log('Connection failed:', err);
      },

      complete: () => {
        console.log('Market closed');
      }

    });

  }

}
```

## 13. Output in Browser Console

```text
Current stock price: 1500
Current stock price: 1550
Current stock price: 1480
Connection failed: Connection to server lost
```

Notice that `Market closed` is not printed because the Observable terminates due to an error instead of completing normally.

## 14. Understanding the Execution Flow

1. First, the `startObservable()` method is called.
2. An Observable is created and stored in the `observable` variable.
3. The Observable's callback does not execute immediately because Observables use lazy execution.
4. `observable.subscribe()` is called, which triggers the Observable's execution.
5. `subscriber.next(1500)` emits the first stock price.
6. The `next` callback receives 1500 and prints it.
7. `subscriber.next(1550)` emits the second stock price.
8. The `next` callback receives 1550 and prints it.
9. `subscriber.next(1480)` emits the third stock price.
10. The `next` callback receives 1480 and prints it.
11. `subscriber.error()` sends an error notification.
12. The `error` callback executes and prints the error message.
13. The Observable terminates, so no further values can be emitted.
14. The `complete` callback does not execute because the Observable terminated due to an error.

## 15. Difference Between next(), error() and complete()

| Method | Purpose | Behaviour |
|---|---|---|
| `subscriber.next()` | Emits a new value | Can be called multiple times before termination. |
| `subscriber.error()` | Sends an error notification | Terminates the Observable immediately. |
| `subscriber.complete()` | Sends a completion notification | Terminates the Observable normally. |

## 16. Important Concepts to Remember

| Concept | Meaning |
|---|---|
| `Observable` | A source that can emit multiple values over time. |
| `new Observable()` | Creates an Observable. |
| `subscriber` | Allows the Observable to send values and notifications. |
| `subscriber.next()` | Emits a value to subscribers. |
| `subscriber.error()` | Sends an error notification and terminates the Observable. |
| `subscriber.complete()` | Signals that the Observable has finished normally. |
| `subscribe()` | Listens to the Observable and triggers its execution. |
| `next` | Callback that receives emitted values. |
| `error` | Callback that handles errors. |
| `complete` | Callback that handles normal completion. |
| Lazy Execution | The Observable starts executing only when someone subscribes to it. |

## 17. Important Note: Error vs Completion

Consider these two situations:

**Situation 1: Normal Completion**

```typescript
subscriber.next(1500);
subscriber.next(1550);
subscriber.complete();
```

Output:

```text
Current stock price: 1500
Current stock price: 1550
Market closed
```

Here, the Observable finishes normally, so the `complete` callback executes.

**Situation 2: Error Occurs**

```typescript
subscriber.next(1500);
subscriber.next(1550);
subscriber.error('Connection to server lost');
```

Output:

```text
Current stock price: 1500
Current stock price: 1550
Connection failed: Connection to server lost
```

Here, the Observable terminates due to an error, so the `error` callback executes instead of the `complete` callback.

**Main Takeaway:** An Observable can emit multiple values using `subscriber.next()`. If something goes wrong, `subscriber.error()` terminates it and invokes the error callback. If everything finishes normally, `subscriber.complete()` terminates it and invokes the completion callback.

If you write subscriber.complete() after subscriber.error(), the complete() will be ignored because the Observable has already terminated due to the error.
Example
let observable = new Observable<number>(subscriber => {

    subscriber.next(1500);
    subscriber.next(1550);

    subscriber.error('Connection to server lost');

    subscriber.complete();

});


Output
Current stock price: 1500
Current stock price: 1550
Connection failed: Connection to server lost


Notice that Market closed is not printed.
Why?
1. subscriber.next() emits values normally.
2. subscriber.error() sends an error notification and terminates the Observable.
3. Once terminated, the Observable cannot send any more notifications.
4. Therefore, the subsequent subscriber.complete() is ignored.