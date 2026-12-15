This code demonstrates how to use an RxJS Subject to send the same values to multiple subscribers simultaneously.

Unlike a normal Observable, a Subject allows us to subscribe to it and also manually emit values using next().
1. Creating a Subject
let subject = new Subject<number>();
- let subject → Declares a variable named subject.
- new Subject() → Creates a new RxJS Subject.
- <number> → Specifies that the Subject will emit numeric values.
Important: A Subject acts as both:
- An Observable (subscribers can listen to it).
- An Observer (we can send values to it using next()).

2. First Subscriber
subject.subscribe(value => {
    console.log('Subscriber 1:', value);
});
- subscribe() registers the first subscriber.
- value receives the values emitted by the Subject.
- Whenever the Subject emits a value, this subscriber receives it.
- console.log() displays the received value.

3. Second Subscriber
subject.subscribe(value => {
    console.log('Subscriber 2:', value);
});
- Registers a second subscriber to the same Subject.
- This subscriber also receives every value emitted by the Subject.
- Both subscribers listen to the same Subject.
Important: A Subject supports multiple subscribers. When a value is emitted, all currently subscribed observers receive that value.

4. Emitting Values Using next()
subject.next(10);
subject.next(20);
subject.next(30);
- next() is used to emit or send a value through the Subject.
- Each call broadcasts the value to all currently subscribed observers.
- Here, the Subject emits 10, 20 and 30.
For example, when we write:
subject.next(10);
Both subscribers receive 10.

5. Completing the Subject
subject.complete();
- Indicates that the Subject has finished emitting values.
- Sends a completion notification to all its subscribers.
- No further values can be emitted to those subscribers.
- Their complete callbacks would execute if provided.

6. Complete Code
import { Subject } from 'rxjs';

export class RxjsDemo16 {

  startObservable() {

    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(10);
    subject.next(20);
    subject.next(30);

    subject.complete();

  }

}

7. Output in Browser Console
Subscriber 1: 10
Subscriber 2: 10

Subscriber 1: 20
Subscriber 2: 20

Subscriber 1: 30
Subscriber 2: 30

8. Understanding the Execution Flow
1. A Subject is created.
2. The first subscriber subscribes to the Subject.
3. The second subscriber subscribes to the same Subject.
4. subject.next(10) sends 10 to both subscribers.
5. subject.next(20) sends 20 to both subscribers.
6. subject.next(30) sends 30 to both subscribers.
7. subject.complete() notifies both subscribers that the Subject has completed.


9. Subject vs Observable
Observable	Subject
Subscribers listen to emitted values.	Subscribers listen to emitted values.
Values are generally produced by the Observable's internal execution logic.	We can manually emit values using next().
A normal Observable subscription has its own execution.	Multiple subscribers share the same emissions.
An Observable is unicast by default.	A Subject is multicast.
What does Multicast mean?
Multicast means sending the same emitted value to multiple subscribers simultaneously.

For example:
Subject

Emits 10, 20, 30
Subscriber 1

10, 20, 30
Subscriber 2

10, 20, 30


10. Important Concepts to Remember
Concept	Meaning
Subject	An object that acts as both an Observable and an Observer.
subscribe()	Registers a subscriber to receive values.
next()	Emits a value to all current subscribers.
complete()	Completes the Subject and notifies its subscribers.
Multicast	Sends the same values to multiple subscribers.
Main Takeaway: A Subject allows us to manually emit values using next() and broadcast those values to multiple subscribers simultaneously. This is called multicasting.

One additional point: A normal Subject does not remember previously emitted values. A subscriber joining after next(10) will not receive that earlier value; it will receive only future emissions.