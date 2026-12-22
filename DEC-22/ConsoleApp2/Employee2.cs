using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Employee2
    {
        private decimal salary;

        public decimal Salary
        {
            get { 
                return salary;
            }
            set {
                if(value >= 0)      
                    salary = value;
                else
                    Console.WriteLine("Salary cannot be negative");
            }

        }
    }
}
