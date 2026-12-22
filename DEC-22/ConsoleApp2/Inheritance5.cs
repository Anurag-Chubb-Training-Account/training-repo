using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    class Developer2 : Employee4
    {
        public Developer2(string name): base(name) //If you don't write : base(name), C# automatically tries to call the parameterless constructor of the parent class. If the parent class has a parameterless constructor, the code works. However, if the parent class has only a parameterized constructor, you get a compilation error because C# cannot automatically pass the required arguments. Therefore, base(name) is used to explicitly call the parent class constructor and pass the name argument.
        {
            Console.WriteLine("Developer constructor " + name);
        }
    }
}
