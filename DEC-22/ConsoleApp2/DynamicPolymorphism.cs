using System;
using System.Collections.Generic;
using System.Text;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace ConsoleApp2
{
    class Employee5
    {
        public virtual void Work()
        {
            Console.WriteLine("Employee is working");
        }
    }

    class Developer : Employee5
    {
        public override void Work()
        {
            Console.WriteLine("Developer is writing code");
        }
    }

    class Manager2 : Employee5
    {
        public override void Work()
        {
            Console.WriteLine("Manager is managing the team");
        }
    }

    class Tester : Employee5
    {
        public override void Work()
        {
            Console.WriteLine("Tester is testing the application");
        }
    }
}

//1.What is virtual and what is it used for?
//virtual is a keyword used in a parent class to allow its methods to be overridden by child classes. It provides a default implementation of a method, which child classes can optionally modify according to their requirements. For example, the Employee5 class defines a virtual Work() method that child classes can customize.
//2. What is override and what is it used for?
//override is a keyword used in a child class to provide a different implementation of a method that is declared virtual or abstract in the parent class. In your example, Developer, Manager2, and Tester override the Work() method to provide their own implementations.
//3. What happens if we don't write virtual in the parent class?
//If we don't write virtual in the parent class, the method cannot be overridden using override in the child class, and trying to do so results in a compilation error. The child class can still define a method with the same name, but it will hide the parent's method rather than override it.
//4. What happens if we don't write override in the child class?
//If we don't write override, the child class cannot provide runtime polymorphic behavior through that method. If it declares a method with the same name, it hides the parent's method instead of overriding it (usually with a warning if new is not specified). When accessed through a parent-class reference, the parent's virtual implementation will execute.

//Remember:
//- virtual → Allows a parent method to be overridden.
//- override → Provides a new implementation of the parent method.
//- virtual + override → Enables runtime polymorphism (dynamic method dispatch).
//give eg of 4.
//Example: Not writing override in the child class
//class Employee
//{
//    public virtual void Work()
//    {
//        Console.WriteLine("Employee is working");
//    }
//}

//class Developer : Employee
//{
//    public void Work()
//    {
//        Console.WriteLine("Developer is writing code");
//    }
//}
//Program.cs
//Employee emp = new Developer();

//emp.Work();
//Output:
//Employee is working
//Why ?
//-Employee emp = new Developer(); creates a Developer object but stores it in an Employee reference.
//- Since Developer.Work() does not use override, it hides the parent's method instead of overriding it.
//- Therefore, the parent's Work() method executes when called through the parent reference.
//But if you write:
//Developer dev = new Developer();
//dev.Work();
//Output:
//Developer is writing code
//Key point: Without override, runtime polymorphism does not happen. The method is hidden rather than overridden.
