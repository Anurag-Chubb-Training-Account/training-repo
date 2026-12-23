using ConsoleApp4;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Text;
using System.Xml.Linq;

namespace ConsoleApp4
{
    class Employee2
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public int DepartmentId { get; set; }
    }

    class Department
    {
        public int DepartmentId { get; set; }
        public string DepartmentName { get; set; } = "";
    }

    class Join
    {
        public static void Call()
        {
            List<Employee2> employees = new List<Employee2>()
        {
            new Employee2 { Id = 101, Name = "Rahul", DepartmentId = 1 },
            new Employee2 { Id = 102, Name = "Priya", DepartmentId = 2 },
            new Employee2 { Id = 103, Name = "Amit", DepartmentId = 1 },
            new Employee2 { Id = 104, Name = "Sneha", DepartmentId = 3 },
            new Employee2 { Id = 105, Name = "Kiran", DepartmentId = 5 }
        };

            List<Department> departments = new List<Department>()
        {
            new Department { DepartmentId = 1, DepartmentName = "IT" },
            new Department { DepartmentId = 2, DepartmentName = "HR" },
            new Department { DepartmentId = 3, DepartmentName = "Finance" },
            new Department { DepartmentId = 4, DepartmentName = "Marketing" }
        };

            var result = employees.Join(
                departments,
                e => e.DepartmentId,
                d => d.DepartmentId,
                (e, d) => new
                {
                    e.Name,
                    d.DepartmentName
                }
            );


            // line 41 to 50 can be alternatively written as the below commented code. both give the same result.
            //var result = from e in employees
            //             join d in departments
            //             on e.DepartmentId equals d.DepartmentId
            //             select new
            //             {
            //                 e.Name,
            //                 d.DepartmentName
            //             };


            foreach (var item in result)
            {
                Console.WriteLine($"{item.Name} - {item.DepartmentName}");
            }
        }
    }
}

// Line 41 to 50
/*
Let's break this code down carefully. The main thing to understand is how Join() matches records from two collections and how the result is created.
1. The complete code
var result = employees.Join(
    departments,
    e => e.DepartmentId,
    d => d.DepartmentId,
    (e, d) => new
{
    e.Name,
    d.DepartmentName
}
);

foreach (var item in result)
{
    Console.WriteLine($"{item.Name} - {item.DepartmentName}");
}



The Join() method takes four arguments.

2. First argument – Which collection to join?
employees.Join(departments, ...)
- employees is the first collection (outer collection).
- departments is the second collection (inner collection).
We want to combine employee records with department records.

Think of it like this:
employees collection - First collection
Join()
departments collection - Second collection


3. Second argument – First collection's matching key
e => e.DepartmentId
This is called the outer key selector.

Let's understand it:
- e is a variable representing an individual employee object.
- e.DepartmentId accesses that employee's DepartmentId property.
- => is the lambda operator.

For example, when Join() processes the employees:
new Employee2 { Id = 101, Name = "Rahul", DepartmentId = 1 }
new Employee2 { Id = 102, Name = "Priya", DepartmentId = 2 }
new Employee2 { Id = 103, Name = "Amit", DepartmentId = 1 }

The lambda extracts:
1
2
1
These are the keys that will be matched with the department collection.

Important: e is not a predefined variable.You can name it anything.

For example:
employee => employee.DepartmentId
Both mean exactly the same thing.


4. Third argument – Second collection's matching key
d => d.DepartmentId
This is called the inner key selector.
- d represents an individual department object.
- d.DepartmentId accesses its DepartmentId property.

For example:
new Department { DepartmentId = 1, DepartmentName = "IT" }
new Department { DepartmentId = 2, DepartmentName = "HR" }
new Department { DepartmentId = 3, DepartmentName = "Finance" }
new Department { DepartmentId = 4, DepartmentName = "Marketing" }

The lambda extracts:
1
2
3
4
Now Join() compares the keys from both collections.


How matching happens
Employee keys
Rahul
1
Priya
2
Amit
1
Sneha
3
Kiran
5
Department keys
IT
1
HR
2
Finance
3
Marketing
4

Matching results
- Rahul (1) → IT (1)
- Priya (2) → HR (2)
- Amit (1) → IT (1)
- Sneha (3) → Finance (3)
- Kiran (5) → No match


5. Fourth argument – What should the result contain?
This is the most important part:
(e, d) => new
{
    e.Name,
    d.DepartmentName
}
This is called the result selector.

It determines what information should be returned after matching the records.

Let's break it down.

(e, d)

These are two parameters:
-e represents the matching employee object.
- d represents the matching department object.

For example, when Rahul matches IT:
-e refers to Rahul's Employee2 object.
- d refers to IT's Department object.

new { }
new
{
    e.Name,
    d.DepartmentName
}
This creates a new anonymous object containing only the selected properties.

It is equivalent to writing:
new
{
    Name = e.Name,
    DepartmentName = d.DepartmentName
}
Both are valid.

Why anonymous object?

Because we don't need to create a separate class just to store these two properties.

The resulting objects will look conceptually like:
{
    Name = "Rahul",
    DepartmentName = "IT"
}

{
    Name = "Priya",
    DepartmentName = "HR"
}


6.Understanding the foreach loop
foreach (var item in result)
{
    Console.WriteLine($"{item.Name} - {item.DepartmentName}");
}


Here:
-result contains the matching anonymous objects.
- item represents one anonymous object at a time.
- item.Name accesses the employee name.
- item.DepartmentName accesses the department name.


The output is:
Rahul - IT
Priya - HR
Amit - IT
Sneha - Finance


7.Complete Join() structure to remember
Join() syntax
collection1.Join(
    collection2,
    outerKeySelector,
    innerKeySelector,
    resultSelector
);


Argument Your example
Collection 2	departments
Outer key	e => e.DepartmentId
Inner key	d => d.DepartmentId
Result selector	(e, d) => new { ... }


8.Test your understanding
1.What does `e` represent in `e => e.DepartmentId`?
A department object
An employee object - ans
The entire employee list
e represents an individual employee object from the first collection.

2. What is the purpose of `(e, d) => new { e.Name, d.DepartmentName }`?
To sort the collections
To filter employees
To decide which properties appear in the result - ans
Correct


The result selector creates an anonymous object containing the selected properties from both matching objects.
3. What happens if an employee has DepartmentId = 5 but no department has ID 5?
The employee is skipped - ans
An exception is thrown
The employee is assigned to the first department

Join() behaves like an INNER JOIN, so unmatched records are excluded.
Check answersScore: 3 / 3
Final takeaway: Join() first matches the keys from two collections, then uses the result selector (e, d) to decide what data to extract from each matching pair.

*/
