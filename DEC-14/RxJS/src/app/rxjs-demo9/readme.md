let observable = from(employees);


- from() is an RxJS creation function.
- It converts the given array into an Observable.
- The Observable emits each array element individually, in the same order.


2. Complete example
import { from } from 'rxjs';

let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

let observable = from(employees);

observable.subscribe(value => {
    console.log('Employee:', value);
});


Output:
Employee: Rahul
Employee: Priya
Employee: David
Employee: Sneha


After emitting all four values, the Observable automatically completes.
3. Difference between of() and from()
This is particularly important.

Using of():
of(['Rahul', 'Priya', 'David', 'Sneha']);


Emits the entire array as one single value.

Using from():
from(['Rahul', 'Priya', 'David', 'Sneha']);
Emits each employee name as a separate value.


of()	
Emits the entire array as one value when given an array argument.	

from()
Emits each array element separately.



give eg output of of and from when given an array of strings as argument
Consider this array:

let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

1. Using of()
let observable = of(employees);

observable.subscribe(value => {
    console.log(value);
});

Output:

['Rahul', 'Priya', 'David', 'Sneha']
Here, the entire array is emitted as one single value. The subscribe() callback executes only once.

2. Using from()
let observable = from(employees);

observable.subscribe(value => {
    console.log(value);
});

Output:
Rahul
Priya
David
Sneha

Here, each array element is emitted as a separate value. The subscribe() callback executes four times.

Comparison
of(employees)
- Emits the entire array once.
- Callback executes once.

from(employees)
- Emits each element separately.
- Callback executes four times.

Remember: of(employees) = 1 emission (entire array).

from(employees) = 4 emissions (individual names).