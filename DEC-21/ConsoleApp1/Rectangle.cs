using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Rectangle
    {
        public int Length { get; set; }
        public int Width { get; set; }

        public int CalculateArea()
        {
            return Length * Width;
        }

        public int CalculatePerimeter()
        {
            return 2 * (Length + Width);
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Length: {Length}");
            Console.WriteLine($"Width: {Width}");
            Console.WriteLine($"Area: {CalculateArea()}");
            Console.WriteLine($"Perimeter: {CalculatePerimeter()}");
            Console.WriteLine();
        }
    }
}
