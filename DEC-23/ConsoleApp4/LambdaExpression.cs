using System;
using System.Collections.Generic;
using System.Text;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace ConsoleApp4
{
    internal class LambdaExpression
    {
        public delegate int Operation(int a, int b);

        public static void Call()
        {
            Operation add = (a, b) => a + b; // Lambda Expression

            Operation subtract = (a, b) => a - b;

            Operation multiply = (a, b) => a * b;

            Console.WriteLine("Addition: " + add(20, 10));

            Console.WriteLine("Subtraction: " + subtract(20, 10));

            Console.WriteLine("Multiplication: " + multiply(20, 10));

            Operation calculate = (a, b) =>
            {
                int result = a + b;

                Console.WriteLine("Calculating...");

                return result;
            };

            Console.WriteLine(calculate(10, 20));
        }
    }
}


//A Lambda Expression in C# is a short way of writing an anonymous function (a function without a name).

//It allows us to define a method inline without separately declaring a named method.


//Why are lambda expressions used?
//1. Less code: Avoids writing separate methods for small operations.
//2. Anonymous functions: We can define functions without giving them names.
//3. Delegates: Lambda expressions can be assigned to delegates.
//4. LINQ: Frequently used with LINQ methods such as Where(), Select(), Any() and Sum().