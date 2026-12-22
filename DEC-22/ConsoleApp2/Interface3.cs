using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    interface IEmployee
    {
        // Abstract method (implicitly abstract)
        void Work();

        // Property
        string Name { get; set; }

        // Constant (implicitly public and static)
        const int MaxEmployees = 100;

        // Static field
        static int EmployeeCount = 0;

        // Static property
        static string CompanyName { get; set; } = "CHUBB";

        // Static method
        static void DisplayCompany()
        {
            Console.WriteLine("Company: " + CompanyName);
        }

        // Default implementation
        void Display()
        {
            Console.WriteLine("Employee Name: " + Name);
        }
    }

    class Developer4 : IEmployee
    {
        public string Name { get; set; } = "";

        // Implementing the abstract method
        public void Work()
        {
            Console.WriteLine(Name + " is writing code");
        }
    }
}



//In C#, an interface can contain several members besides bodyless (abstract) methods.
//1.Properties – Declare properties without providing storage.
//2. Indexers – Define how objects can be accessed using an index.
//3.Events – Declare events that implementing classes must provide.
//4. Constants – Can contain constants using const.
//5.Static members – Can contain static methods, properties and fields (with restrictions depending on the member type).
//6. Default interface methods – Methods with a body that implementing classes can use without necessarily providing their own implementation.
//7. Static abstract methods – Require implementing types to provide a static implementation (supported in modern C#).