using ConsoleApp3;
using System.Collections;

//1. employee.cs
//Employee emp1 = new Employee
//{
//    Id = 101,
//    Name = "Rahul"
//};

//Employee emp2 = new Employee
//{
//    Id = 101,
//    Name = "Rahul"
//};

//Console.WriteLine(emp1 == emp2); // False -- Reference

//2.employee.cs
//Employee emp1 = new Employee
//{
//    Id = 101,
//    Name = "Rahul"
//};

//Employee emp2 = emp1;

//Console.WriteLine(emp1 == emp2); // True -- Reference




//3. employee2.cs
//Employee2 emp1 = new Employee2(101, "Rahul");

//Employee2 emp2 = new Employee2(101, "Rahul");

//Console.WriteLine(emp1 == emp2); // True


//4. composition.cs
//Car car = new Car();

//car.StartCar();
//car.StopCar();


//5. opencloseprinciple.cs
//ReportService service = new ReportService();

//service.GenerateReport(new PdfReport());
//service.GenerateReport(new ExcelReport());
//// new addition
//service.GenerateReport(new CsvReport());


// Collections

//1. ArrayList
//ArrayList items = new ArrayList();

//items.Add(100);
//items.Add(200);
//items.Add("Rahul");

//// Unboxing
//int first = (int)items[0];
//int second = (int)items[1];

//// Reference type casting
//string name = (string)items[2];

//Console.WriteLine(first + second);
//Console.WriteLine(name);

//Boxing is the process of converting a Value Type (such as int, float, double, or bool) into a Reference Type (object). In simple words, when a value type is assigned to an object variable, it is called Boxing. During boxing, an object is created on the managed heap, the value is copied into that object, and the obj variable stores the reference (address) of that object on the managed heap. For example, int num = 100; object obj = num; Here, the integer value 100 is converted into an object.

//Unboxing is the reverse process of Boxing, where an object is converted back into its original Value Type. It involves extracting the value stored inside the object using explicit type casting.For example, int result = (int)obj; Here, the boxed integer value is extracted from the object and stored back in an integer variable.

//Boxing happens implicitly, whereas Unboxing requires explicit casting. Both operations can introduce performance overhead. Generic collections such as List<int> help avoid unnecessary boxing and unboxing when working with value types.





//2. List<T>
//List<int> numbers = new List<int>()
//        {
//            10, 20, 30, 40, 50
//        };

// Add
//numbers.Add(60);

//// Add multiple values
//numbers.AddRange(new int[] { 70, 80 });

//// Insert at index 2
//numbers.Insert(2, 25);

//// Access an element
//Console.WriteLine(numbers[0]);

//// Update an element
//numbers[0] = 100;

//// Remove by value
//numbers.Remove(30);

//// Remove by index
//numbers.RemoveAt(1);

//// Check if a value exists
//Console.WriteLine(numbers.Contains(40));

//// Find index
//Console.WriteLine(numbers.IndexOf(40));

//// Count
//Console.WriteLine(numbers.Count);

//// Capacity
//Console.WriteLine(numbers.Capacity);

//// Sort
//numbers.Sort();

//// Reverse
//numbers.Reverse();

//// Display all values
//foreach (int number in numbers) // it only travels left to right 
//{
//    Console.WriteLine(number);
//}

//for (int i = 2; i < numbers.Count; i++) // more control over the iteration
//{

//}

//// Clear the list
//numbers.Clear();




//3. Dictionary<TKey, TValue>

Dictionary<int, string> employees = new Dictionary<int, string>();

// 1. Add elements
employees.Add(101, "Rahul");
employees.Add(102, "Priya");
employees.Add(103, "Arjun");
employees.Add(104, "Sneha");

// 2. Access by key
Console.WriteLine(employees[102]);

// 3. Update a value
employees[102] = "Anjali";

// 4. Remove an element
employees.Remove(103);

// 5. Check if a key exists
Console.WriteLine(employees.ContainsKey(101));

// 6. Check if a value exists
Console.WriteLine(employees.ContainsValue("Rahul"));

// 7. Add without throwing a duplicate key exception
bool added = employees.TryAdd(101, "Kiran");
Console.WriteLine("Added: " + added);

// 8. Safely retrieve a value
if (employees.TryGetValue(999, out string? name))
{
    Console.WriteLine(name);
}
else
{
    Console.WriteLine("Employee not found");
}

// 9. Display all keys
foreach (int key in employees.Keys)
{
    Console.WriteLine(key);
}

// 10. Display all values
foreach (string value in employees.Values)
{
    Console.WriteLine(value);
}

// 11. Display all key-value pairs
foreach (var emp in employees)
{
    Console.WriteLine($"{emp.Key} - {emp.Value}");
}

// 12. Count elements
Console.WriteLine(employees.Count);

// 13. Clear all elements
employees.Clear();

Console.WriteLine(employees.Count);