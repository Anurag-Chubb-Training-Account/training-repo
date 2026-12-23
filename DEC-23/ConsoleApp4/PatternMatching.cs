using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp4
{

    class PatternMatching
    {
        public static void Call()
        {
            object[] values = { 100, "Rahul", 25.5, true };

            foreach (object value in values)
            {
                switch (value)
                {
                    case int number:
                        Console.WriteLine($"Integer: {number}");
                        break;

                    case string name:
                        Console.WriteLine($"String: {name}");
                        break;

                    case double amount:
                        Console.WriteLine($"Double: {amount}");
                        break;

                    case bool status:
                        Console.WriteLine($"Boolean: {status}");
                        break;

                    default:
                        Console.WriteLine("Unknown type");
                        break;
                }
            }
        }
    }
}

//In case int number:, this is called type pattern matching in C#.
//- int → The data type we are checking for.
//- number → A variable that stores the value after successfully matching the type.
