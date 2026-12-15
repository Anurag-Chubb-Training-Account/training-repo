This code demonstrates how a Subject behaves when subscribers join at different times. A subscriber receives only the values emitted after it subscribes. It does not receive previously emitted values.
1. Creating a Subject
let subject = new Subject<number>();


- Creates an RxJS Subject.
- <number> specifies that it will emit numeric values.
- A Subject allows multiple subscribers to receive the same emitted values.
2. First Subscriber
subject.subscribe(value => {
    console.log('Subscriber 1:', value);
});


- Registers the first subscriber.
- It listens to the Subject and receives all values emitted after it subscribes.
3. Emitting the First Two Values
subject.next(10);
subject.next(20);


- next() emits a value through the Subject.
- Both values are received by Subscriber 1.
- Subscriber 2 has not subscribed yet, so it cannot receive these values.
4. Second Subscriber
subject.subscribe(value => {
    console.log('Subscriber 2:', value);
});


- Registers the second subscriber.
- It starts receiving values from this point onwards.
- It does not receive 10 and 20 because they were emitted before it subscribed.
Important: A normal Subject does not store previously emitted values.
5. Emitting the Next Two Values
subject.next(30);
subject.next(40);


- Both subscribers are now subscribed.
- Therefore, both receive 30 and 40.
6. Completing the Subject
subject.complete();


- Indicates that the Subject has finished emitting values.
- Notifies all active subscribers that the Subject has completed.
- No further values can be emitted.

7. Output in Browser Console
Subscriber 1: 10
Subscriber 1: 20

Subscriber 1: 30
Subscriber 2: 30

Subscriber 1: 40
Subscriber 2: 40


8. Understanding the Execution Flow
Execution	Subscriber 1	Subscriber 2
First subscriber joins	Subscribed	Not subscribed
subject.next(10)	Receives 10	—
subject.next(20)	Receives 20	—
Second subscriber joins	Subscribed	Subscribed
subject.next(30)	Receives 30	Receives 30
subject.next(40)	Receives 40	Receives 40
subject.complete()	Completed	Completed