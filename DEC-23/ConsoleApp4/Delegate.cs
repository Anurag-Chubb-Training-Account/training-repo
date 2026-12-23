using System;
using System.Collections.Generic;
using System.Reflection;
using System.Reflection.Metadata;
using System.Text;
using System.Xml.Linq;

namespace ConsoleApp4
{
    internal class Delegate1
    {
        public delegate int Operation(int a, int b);

        public static int Add(int a, int b)
        {
            return a + b;
        }

        public static int Multiply(int a, int b)
        {
            return a * b;
        }

        public static void Call()
        {
            Operation op = Add;

            Console.WriteLine(op(10, 20));

            op = Multiply;

            Console.WriteLine(op(10, 20));
        }
    }
}


//What is a Delegate in C#?
//A delegate is a type-safe function pointer in C# that holds a reference to a method. It allows us to store a method in a variable and invoke that method through the delegate.

//A delegate defines the return type and parameter types of the methods it can reference.
//1. Delegate declaration
//public delegate int Operation(int a, int b);


//Here:
//-Operation is the delegate name.
//- int is the return type.
//- int a, int b are the parameters.
//- It can reference any method having the same signature.


//3. Is static required for a delegate?
//No. static is NOT required when declaring a delegate.

//For example:
//public delegate int Operation(int a, int b);


//The delegate declaration itself does not need static.

//In the above example, Add() and Multiply() are static because Call() is also static.

//Important distinction:
//-A static method can directly call another static method without creating an object.
//- A static method cannot directly call a non-static (instance) method without creating an object.
//- A delegate can reference both static and non-static methods.