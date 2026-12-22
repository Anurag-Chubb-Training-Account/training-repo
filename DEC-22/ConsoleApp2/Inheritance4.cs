using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    class Employee4
    {
        public string Name { get; set; }

        public Employee4(string name)
        {
            Name = name;

            Console.WriteLine("Employee constructor " + Name);
        }
    }
}
