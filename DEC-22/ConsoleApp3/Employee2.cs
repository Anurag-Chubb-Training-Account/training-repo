using System;
using System.Collections.Generic;
using System.ComponentModel.Design;
using System.Reflection.Metadata;
using System.Runtime.Intrinsics.X86;
using System.Text;
using System.Xml.Linq;

namespace ConsoleApp3
{
    public record Employee2(int Id, string Name);
}


//this is called a Positional Record in C#. Let's break it down.
//namespace ConsoleApp3
//{
//    public record Employee2(int Id, string Name);
//}
//1. namespace ConsoleApp3
//Defines a namespace named ConsoleApp3 to organize related classes, records, etc.

//2. public record Employee2
//- public: The record can be accessed from other namespaces/projects(subject to assembly access).
//- record: Declares a record type.
//- Employee2: Name of the record.
//A record is a reference type (unless declared as record struct) that provides value - based equality by default.

//3. (int Id, string Name)
//These are called Primary Constructor Parameters(positional record parameters).
//- Id is an integer parameter.
//- Name is a string parameter.
//The compiler automatically creates public properties for them.

//Conceptually, it is similar to writing:
//public record Employee2
//{
//    public int Id { get; init; }
//    public string Name { get; init; }

//    public Employee2(int id, string name)
//    {
//        Id = id;
//        Name = name;
//    }
//}
//4. How to create objects
//Employee2 emp1 = new Employee2(101, "Rahul");

//Employee2 emp2 = new Employee2(101, "Rahul");

//Console.WriteLine(emp1 == emp2);
//Output:
//True
//Why? Because records compare their values by default rather than comparing object references.

//5. Important difference
//Class                                 Record
//Reference type                        Reference type (record class)
//Reference-based equality by default	Value-based equality by default
//Properties can use set                Positional record properties use init
//No automatic value equality           Automatic value equality

//Remember: record Employee2(int Id, string Name); creates a record with a constructor and properties automatically, reducing the amount of code you need to write.

//is record a special type of class?
//Yes!A record is a special kind of class in C# that provides built-in value-based equality.

//More precisely, C# has two main record forms:
//1. Record class – A reference type.
//2. Record struct – A value type.
//When you write:
//public record Employee(int Id, string Name);
//C# treats it as a record class by default.
//Class vs Record
//Feature Class   Record class
//Type    Reference type  Reference type
//Equality by default Reference-based Value-based
//Inheritance Supported   Supported
//Automatic ToString()    Basic type name Displays property values
//Automatic equality methods No  Yes
//Example
//public record Employee(int Id, string Name);

//Employee emp1 = new Employee(101, "Rahul");
//Employee emp2 = new Employee(101, "Rahul");

//Console.WriteLine(emp1 == emp2); // True
//Remember: A record class is a reference type like a normal class, but it is designed primarily for storing data and provides value - based equality automatically.