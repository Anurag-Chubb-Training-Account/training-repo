using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    class Manager : Employee3
    {
        public int TeamSize { get; set; }

        public void ManageTeam()
        {
            Console.WriteLine(
                $"{Name} manages {TeamSize} employees"
            );
        }
    }
}
