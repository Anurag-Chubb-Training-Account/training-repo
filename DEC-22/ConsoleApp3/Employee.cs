using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3
{
    class Employee
    {
        public int Id { get; set; }

        public string Name { get; set; } = "";
    }
}

//This is called Object Initialization using an Object Initializer in C#.

//Let's break it down:
//Employee emp1 = new Employee
//                {
//                    Id = 101,
//                    Name = "Rahul"
//                };


//Step - by - step explanation
//1. Employee emp1

//Declares a reference variable named emp1 of type Employee.

//2. new Employee

//Creates a new Employee object in memory by calling its constructor.

//3. { Id = 101, Name = "Rahul" }

//This is an Object Initializer.It assigns values to the object's properties during object creation.

//It is equivalent to writing:
//Employee emp1 = new Employee();

//emp1.Id = 101;
//emp1.Name = "Rahul";


//Important
//For this to work, the Employee class should have a parameterless constructor (provided automatically if no constructor is explicitly defined) and settable properties:
//class Employee
//{
//    public int Id { get; set; }
//    public string Name { get; set; }
//}


//In short: An object initializer allows us to create an object and initialize its properties in a single statement without explicitly calling property assignments separately.
