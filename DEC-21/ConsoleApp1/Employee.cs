using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Employee
    {
        public int ID { get; } // read only prop 
                               // if we dont use set then we can only read the value of ID but cannot change it.
                               // if we dont use get then we can only set the value of ID but cannot read it.


        public string Name = " "; // this also means get and set but it is not a property it is a field. 

        public string Department { get; set; }

        public int Salary { get; set; }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {ID}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Department: {Department}");
            Console.WriteLine($"Salary: {Salary}");
        }
    }
}
