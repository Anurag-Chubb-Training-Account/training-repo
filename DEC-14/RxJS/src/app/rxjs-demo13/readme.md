1. Component Class
export class RxjsDemo13 {


- Defines a component class named RxjsDemo13.

2. startObservable()
startObservable() {


- Defines a method that creates and subscribes to an Observable.

3. Creating Observable
let observable = of(100, 200, 300, 400);


- of() creates an Observable that emits four values individually: 100, 200, 300 and 400.

4. Using pipe()
observable.pipe(


- pipe() is used to attach one or more RxJS operators to an Observable.

5. Using filter()
filter(value => value % 2 === 0)


- filter() is an RxJS operator that filters values based on a condition.
- value represents the current emitted value.
- % 2 calculates the remainder when divided by 2.
- === 0 checks whether the remainder is zero.
- Only even numbers pass through the filter.
6. Subscribing
).subscribe(value => {
    console.log(value);
});


- subscribe() starts listening to the filtered Observable.
- value receives each value that passes the filter.
- console.log() prints the received values.
Output
100
200
300
400


All four values are printed because they are even numbers.
Important: map() vs filter()
map()	filter()
Transforms each emitted value.	Selects values based on a condition.
Changes the values.	Keeps or removes values.
Example: value => value * 2	Example: value => value % 2 === 0

Main takeaway: filter() checks every emitted value against a condition and passes only those values that satisfy it to the subscriber.

Required import:
import { of, filter } from 'rxjs';