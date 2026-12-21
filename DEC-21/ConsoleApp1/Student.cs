using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Student
    {
        public int StudentID { get; set; }

        public string Name { get; set; }
        
        public int Marks1 { get; set; }

        public int Marks2 { get; set; }

        public int Marks3 { get; set; }

        public int CalculateTotal()
        {
            return Marks1 + Marks2 + Marks3;
        }

        public double CalculateAverage()
        {
            return CalculateTotal() / 3.0;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Student ID: {StudentID}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Marks 1: {Marks1}");
            Console.WriteLine($"Marks 2: {Marks2}");
            Console.WriteLine($"Marks 3: {Marks3}");
            Console.WriteLine($"Total Marks: {CalculateTotal()}");
            Console.WriteLine($"Average Marks: {CalculateAverage()}");
            Console.WriteLine();
        }
    }
}
