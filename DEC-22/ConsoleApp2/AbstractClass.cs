using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Text;

namespace ConsoleApp2
{
    abstract class Report // if we dont use abstract C# gives a compilation error because a class containing an abstract method must itself be declared abstract.
    {
        public string Title { get; set; } = "";

        public abstract void Generate();

        public void DisplayTitle()
        {
            Console.WriteLine($"Report: {Title}");
        }
    }

    class PdfReport : Report // Take the data and generate pdf
    {
        public override void Generate()
        {
            Console.WriteLine("Generating PDF report");
        }
    }

    class ExcelReport : Report // // Take the data and generate Excel
    {
        public override void Generate()
        {
            Console.WriteLine("Generating Excel report");
        }
    }


    class CsvReport : Report // Take the data and generate Csv
    {
        public override void Generate()
        {
            Console.WriteLine("Generating CSV report");
        }
    }





    // class with Payment method -- abstract class

    // GPAY class -- Payment method

    // Phonepe class -- Payment method

    // Amazonpay class -- Payment method

    // UI -- radio buttons -- phonepe -- dynamically -- 



    // An abstract class in C# is a class declared using the abstract keyword that acts as a blueprint for its child classes. It cannot be instantiated directly, but its objects can be accessed through parent-class references. An abstract class can contain both abstract methods (methods without a body that must be implemented by child classes) and normal methods (methods with an implementation that child classes can reuse). It is mainly used when multiple related classes share common properties and methods, but some behaviours need to be implemented differently by each child class. For example, an abstract Employee class can define a common Name property and an abstract Work() method, which Developer, Manager, and Tester must implement differently.


    //abstract class                    Report	class Report
    //Cannot create its object          Can create its object
    //Can contain abstract methods      Cannot contain abstract methods
    //Can contain normal methods        Can contain normal methods



    //abstract void Generate()                              virtual void Generate()
    //No method body                                        Must have a method body
    //Child class must override it(unless also abstract)	Child class can optionally override it
    //Cannot be called as an implemented base method        Can be called as a base implementation

    // if the child class is also abstract, it is NOT compulsory to override the parent's abstract method.
}
