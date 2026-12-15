This code demonstrates how to use the RxJS of() function, pipe() method and map() operator to transform values emitted by an Observable.

Here, we are calculating an 18% GST on each price.
1. Component Class
export class RxjsDemo12 {


- Defines a class named RxjsDemo12.
- export allows this class to be used in other parts of the application.
2. startObservable() Method
startObservable() {


- Defines a method named startObservable().
- This method contains the logic for creating an Observable and transforming its values.
- It can be called through a button click in the HTML file.
3. Creating an Observable Using of()
let observable = of(100, 200, 300, 400);


- let observable → Declares a variable named observable.
- of() → An RxJS creation function used to create an Observable.
- 100, 200, 300, 400 → The values that the Observable will emit.
The Observable emits these four values individually, in the same order.
4. Using pipe()
observable.pipe(


- pipe() is a method used to apply one or more RxJS operators to an Observable.
- It allows us to transform, filter or modify the values emitted by the Observable.
- Here, we are using pipe() to apply the map() operator.
Important: pipe() does not directly modify the original Observable. It returns a new Observable with the applied transformations.
5. Using map() Operator
map(price => price + price * 0.18)


- map() is an RxJS operator used to transform each value emitted by an Observable.
- price represents the current value emitted by the Observable.
- price * 0.18 calculates 18% of the price.
- price + price * 0.18 adds the calculated 18% to the original price.
- => represents an arrow function.
For example, when price = 100:
100 + (100 * 0.18)
= 100 + 18
= 118


The same calculation is performed for every emitted value.
Original Price	18% GST	Final Price
100	18	118
200	36	236
300	54	354
400	72	472

6. Subscribing to the Observable
).subscribe(value => {

    console.log(value);

});


- subscribe() subscribes to the new Observable returned by pipe().
- It triggers the execution of the Observable.
- value receives each transformed value.
- console.log(value) displays the transformed value in the browser console.
Important: We are subscribing to the Observable returned by pipe(), not directly to the original Observable.
7. Complete Code
export class RxjsDemo12 {

  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe(

      map(price => price + price * 0.18)

    ).subscribe(value => {

      console.log(value);

    });

  }

}


Required imports:
import { of, map } from 'rxjs';


8. Output in Browser Console
118
236
354
472


The Observable emits four original prices, map() transforms each price by adding 18%, and subscribe() receives and prints the transformed values.
9. Understanding the Execution Flow
1. of(100, 200, 300, 400) creates an Observable containing four values.
2. pipe() is used to apply an operator to the Observable.
3. map() receives each emitted price individually.
4. The map() operator calculates the price after adding 18%.
5. The transformed values are passed to the new Observable.
6. subscribe() starts listening to the new Observable.
7. Each transformed value is received and printed using console.log().
8. After emitting all four values, the Observable automatically completes.
10. Important Concepts to Remember
Concept	Meaning
of()	Creates an Observable from the supplied values.
pipe()	Applies one or more operators to an Observable.
map()	Transforms each emitted value.
subscribe()	Listens to the Observable and triggers its execution.
price	Represents the current emitted value.
value	Represents the transformed value received by the subscriber.

Main Takeaway: of() creates an Observable, pipe() allows us to apply operators, map() transforms each emitted value, and subscribe() receives the transformed values.