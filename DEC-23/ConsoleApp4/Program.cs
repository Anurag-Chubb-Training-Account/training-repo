using ConsoleApp4;
using System.Collections;

/*
//1. HashTable
//Yes. Hashtable uses boxing and unboxing when storing and retrieving value types, because it stores keys and values as object

Hashtable employees = new Hashtable();

// 1. Add elements
employees.Add(101, "Rahul");
employees.Add(102, "Priya");
employees.Add(103, "Arjun");

// 2. Add different data types
employees.Add("Department", "IT");
employees.Add("Active", true);

// 3. Access a value with casting
string name = (string)employees[101]!;
Console.WriteLine(name);

// 4. Update a value
employees[102] = "Anjali";

// 5. Remove an element
employees.Remove(103);

// 6. Check if a key exists
Console.WriteLine(employees.ContainsKey(101));

// 7. Check if a value exists
Console.WriteLine(employees.ContainsValue("Rahul"));

// 8. Safely add an element
if (!employees.ContainsKey(104))
{
    employees.Add(104, "Sneha");
}

// 9. Display all keys
foreach (var key in employees.Keys)
{
    Console.WriteLine(key);
}

// 10. Display all values
foreach (var value in employees.Values)
{
    Console.WriteLine(value);
}

// 11. Display key-value pairs
foreach (DictionaryEntry emp in employees)
{
    Console.WriteLine($"{emp.Key} - {emp.Value}");
}

// 12. Count elements
Console.WriteLine(employees.Count);

// 13. Clear all elements
employees.Clear();


//2. HashSet
HashSet<int> numbers = new HashSet<int>()
        {
            10, 20, 30, 40
        };

// Add - returns true
Console.WriteLine(numbers.Add(50));

// Add duplicate - returns False
Console.WriteLine(numbers.Add(20));

// Remove
// for remove return type is bool for HashSet, List, and Dictionary
numbers.Remove(30);

// Search
Console.WriteLine(numbers.Contains(40));

// Count
Console.WriteLine(numbers.Count);

// Display
foreach (int n in numbers)
{
    Console.WriteLine(n);
}

// Union
HashSet<int> other = new HashSet<int>()
        {
            40, 50, 60, 70
        };

numbers.UnionWith(other);

Console.WriteLine(string.Join(", ", numbers));

// Intersection
numbers.IntersectWith(other);
Console.WriteLine("Intersection: " + string.Join(", ", numbers));

// Except
numbers.ExceptWith(other);
Console.WriteLine("Except: " + string.Join(", ", numbers));

// All three methods UnionWith, IntersectWith, ExceptWith modify the original numbers HashSet. They do not create a new set.




//3. Stack
Stack<int> numbers = new Stack<int>();

numbers.Push(10);
numbers.Push(20);
numbers.Push(30);
numbers.Push(40);

Console.WriteLine("Stack: " + string.Join(", ", numbers));

Console.WriteLine("Peek: " + numbers.Peek()); // 40 -- read the element

Console.WriteLine("After Peek: " + string.Join(", ", numbers));

Console.WriteLine("Popped: " + numbers.Pop()); // 40 -- read the element and remove

Console.WriteLine("After Pop: " + string.Join(", ", numbers));

Console.WriteLine("Contains 20: " + numbers.Contains(20));

Console.WriteLine("Count: " + numbers.Count);

numbers.Push(50);

Console.WriteLine("After Push: " + string.Join(", ", numbers));

numbers.Clear();

Console.WriteLine("After Clear - Count: " + numbers.Count);

// google --- amazon --- flipkart --- stackoverflow -- history object of browser - this is eg of stack 



//4. Queue
Queue<int> numbers = new Queue<int>();

// Add elements
numbers.Enqueue(10);
numbers.Enqueue(20);
numbers.Enqueue(30);
numbers.Enqueue(40);

Console.WriteLine("Queue: " + string.Join(", ", numbers));

// Read first element
Console.WriteLine("Peek: " + numbers.Peek());

// Remove first element
Console.WriteLine("Removed: " + numbers.Dequeue());

Console.WriteLine("Queue: " + string.Join(", ", numbers));

// Search
Console.WriteLine("Contains 20: " + numbers.Contains(20));

// Count
Console.WriteLine("Count: " + numbers.Count);

// Add another element
numbers.Enqueue(50);

Console.WriteLine("Queue: " + string.Join(", ", numbers));

// Clear
numbers.Clear();

Console.WriteLine("Count: " + numbers.Count);



//5. SortedDictionary
SortedDictionary<int, string> employees =
              new SortedDictionary<int, string>();

// 1. Add elements in random order
employees.Add(104, "Sneha");
employees.Add(102, "Priya");
employees.Add(105, "Kiran");
employees.Add(101, "Rahul");
employees.Add(103, "Arjun");

// 2. Display all elements
foreach (var emp in employees)
{
    Console.WriteLine($"{emp.Key} - {emp.Value}");
}

// 3. Access by key
Console.WriteLine("Employee: " + employees[102]);

// 4. Update a value
employees[102] = "Anjali";

// 5. Remove an element
employees.Remove(103);

// 6. Search by key
Console.WriteLine("Key exists: " + employees.ContainsKey(101));

// 7. Search by value
Console.WriteLine("Value exists: " + employees.ContainsValue("Rahul"));

// 8. Safely retrieve an element
if (employees.TryGetValue(104, out string? name))
{
    Console.WriteLine("Found: " + name);
}

// 9. Count elements
Console.WriteLine("Count: " + employees.Count);

// 10. Display updated collection
Console.WriteLine("Updated collection:");

foreach (var emp in employees)
{
    Console.WriteLine($"{emp.Key} - {emp.Value}");
}

// 11. Clear collection
employees.Clear();

*/

Delegate1.Call();

Delegate2.Call();

Delegate3.Call();

LambdaExpression.Call();

LINQ.Call();

LINQ2.Call();

string message = "Welcome to C Sharp programming";

Console.WriteLine(message.ToUpper());

Console.WriteLine(message.WordCount());


Prog.Call();

PatternMatching.Call();

ExceptionHandling.Call();

ExceptionHandling2.Call();

ExceptionHandling3.Call();

CustomException.Call();