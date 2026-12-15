1. Understanding timer(3000, 1000)
timer(3000, 1000)


The timer() function accepts two arguments here:
- First argument (3000): Initial delay of 3000 milliseconds (3 seconds) before emitting the first value.
- Second argument (1000): After the first emission, emit the next value every 1000 milliseconds (1 second).
The values emitted are:
- After 3 seconds → 0
- After 4 seconds → 1
- After 5 seconds → 2
- After 6 seconds → 3
- After 7 seconds → 4
- And so on.
Important: The first value is 0, not 1. RxJS starts the sequence from zero and increments it by one with every emission.


3. Output in Browser Console
Immediately after clicking Start
Started


After 3 seconds
Timer fired: 0


After 4 seconds
Timer fired: 1


After 5 seconds
Timer fired: 2


After 6 seconds
Timer fired: 3


After 7 seconds
Timer fired: 4


And this continues every second.