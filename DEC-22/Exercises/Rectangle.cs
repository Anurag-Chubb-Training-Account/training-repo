using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class Rectangle : Shape
    {
        public decimal Length { get; set; }

        public decimal Width { get; set; }

        public Rectangle(decimal length, decimal width)
        {
            Length = length;
            Width = width;
        }


        public override decimal CalculateArea()
        {
            return Length * Width;
        }

        public override decimal CalculatePerimeter()
        {
            return 2 * (Length + Width);
        }
    }
}
