using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3
{
    // The commented -out Employee3 class below violates the Single Responsibility Principle (SRP) because it has multiple responsibilities: calculating salary, saving to a database, and sending emails. Each of these responsibilities should be handled by separate classes to adhere to SRP.
    //class Employee3 
    //{
    //    public void CalculateSalary()
    //    {
    //        Console.WriteLine("Calculating salary");
    //    }

    //    public void SaveToDatabase()
    //    {
    //        Console.WriteLine("Saving employee to database");
    //    }

    //    public void SendEmail()
    //    {
    //        Console.WriteLine("Sending email");
    //    }
    //}


    // To adhere to the Single Responsibility Principle, we can refactor the code by creating separate classes for each responsibility. Below are the refactored classes: moreover they should be in separate files for better organization and maintainability but I have kept them in the same file for simplicity in understanding.
    class SalaryService
    {
        public void CalculateSalary()
        {
            Console.WriteLine("Calculating salary");
        }
    }

    class EmployeeRepository
    {
        public void Save()
        {
            Console.WriteLine("Saving employee to database");
        }

        // Update, Delete data
        // execute a sp
        // execute a function
    }

    class EmailService
    {
        public void SendEmail()
        {
            Console.WriteLine("Sending email");
        }

        // Draft Email
        // Get Email Approval.
    }

}
