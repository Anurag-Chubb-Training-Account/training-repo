This code demonstrates how to use an RxJS BehaviorSubject, which is similar to a normal Subject but has one important difference: it stores the latest emitted value and automatically sends that value to new subscribers when they subscribe.
1. Import Statement
import { BehaviorSubject } from 'rxjs';
- BehaviorSubject is imported from RxJS.
- It is used to create a Subject that remembers its latest emitted value.


2. Creating a BehaviorSubject
let subject = new BehaviorSubject<number>(0);
- let subject → Declares a variable named subject.
- new BehaviorSubject() → Creates a new BehaviorSubject.
- <number> → Specifies that it will emit numeric values.
- (0) → Sets the initial value to 0.
Important: Unlike a normal Subject, a BehaviorSubject requires an initial value.


3. First Subscriber
subject.subscribe(value => {
    console.log('Subscriber 1:', value);
});
- Registers the first subscriber.
- value receives the values emitted by the BehaviorSubject.
- Since a BehaviorSubject has an initial value of 0, Subscriber 1 immediately receives 0 upon subscribing.
Output:
Subscriber 1: 0


4. Emitting Values
subject.next(10);
subject.next(20);
- next() is used to emit new values.
- First, 10 is emitted.
- Then, 20 is emitted.
- Subscriber 1 receives both values.
- The BehaviorSubject also updates its stored latest value each time next() is called.
Output so far:
Subscriber 1: 0
Subscriber 1: 10
Subscriber 1: 20


5. Second Subscriber
subject.subscribe(value => {
    console.log('Subscriber 2:', value);
});
- Registers a second subscriber.
- Since the latest stored value is currently 20, Subscriber 2 immediately receives 20.
- It does not receive the older values 0 and 10.
This is the main feature of BehaviorSubject: A new subscriber automatically receives the latest emitted value.

Output so far:
Subscriber 1: 0
Subscriber 1: 10
Subscriber 1: 20

Subscriber 2: 20


6. Emitting More Values
subject.next(30);
subject.next(40);
- Emits 30 and then 40.
- Both subscribers are currently subscribed.
- Therefore, both receive these values.
- The BehaviorSubject updates its stored latest value to 30 and then 40.
Output:
Subscriber 1: 30
Subscriber 2: 30

Subscriber 1: 40
Subscriber 2: 40


7. Completing the BehaviorSubject
subject.complete();
- Indicates that the BehaviorSubject has finished emitting values.
- Sends a completion notification to all active subscribers.
- No further values can be emitted.
Note: Since we haven't provided complete callbacks inside subscribe(), nothing additional will be printed in the console.


8. Complete Output
Subscriber 1: 0
Subscriber 1: 10
Subscriber 1: 20

Subscriber 2: 20

Subscriber 1: 30
Subscriber 2: 30

Subscriber 1: 40
Subscriber 2: 40

9. Subject vs BehaviorSubject
This is the most important comparison.
Subject	                                                BehaviorSubject
Does not require an initial value.	                    Requires an initial value.
Does not store the latest value for new subscribers.	Stores the latest emitted value.
New subscribers receive only future emissions.	        New subscribers immediately receive the latest value.
Does not provide a current-value property.	            Provides the current value through .value or .getValue().


10. Important Concepts to Remember
Concept	Meaning
BehaviorSubject	A Subject that stores its latest emitted value.
Initial value	The value supplied when creating a BehaviorSubject.
subscribe()	Registers a subscriber.
next()	Emits a new value and updates the stored value.
complete()	Completes the BehaviorSubject.
.value	Gets the current stored value.
.getValue()	Another way to retrieve the current stored value.

Main Takeaway: A normal Subject does not remember previous emissions for new subscribers, whereas a BehaviorSubject stores the latest value and immediately provides it to every new subscriber.