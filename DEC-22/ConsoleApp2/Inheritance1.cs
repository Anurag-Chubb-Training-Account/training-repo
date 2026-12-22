using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    class Employee3
    {
        public int Id { get; set; }

        public string Name { get; set; } = "";

        //Without = "", accessing.Length causes a NullReferenceException.
        //With = "", it prints 0.
        //Remember: = "" initializes a string with an empty value, whereas without it, the default value is null.

        public decimal Salary { get; set; }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {Id}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Salary: {Salary}");
        }
    }
}
