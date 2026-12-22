using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Employee
    {
        public int Id;
        public string Name;
        public string Department;
        public decimal Salary;

        public Employee()
        {
            //this is the default constructor. there can be multiple constructors in a class
        }

        public Employee(int id, string name,
                        string department, decimal salary)
        {
            Id = id;
            Name = name;
            Department = department;
            Salary = salary;

            Console.WriteLine("Constructor executed");
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {Id}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Department: {Department}");
            Console.WriteLine($"Salary: {Salary}");
        }
    }
}
