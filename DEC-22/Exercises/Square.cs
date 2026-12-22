using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class Square : Shape
    {
        public decimal Side { get; set; }

        public Square(decimal sideLength)
        {
            Side = sideLength;
        }

        public override decimal CalculateArea()
        {
            return Side * Side;
        }

        public override decimal CalculatePerimeter()
        {
            return 4 * Side;
        }
    }
}
