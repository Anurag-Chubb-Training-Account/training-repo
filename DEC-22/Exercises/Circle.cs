using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class Circle : Shape
    {
        public decimal Radius { get; set; }

        public Circle(decimal radius)
        {
            Radius = radius;
        }

        public override decimal CalculateArea()
        {
            return (decimal)Math.PI * Radius * Radius;
        }

        public override decimal CalculatePerimeter()
        {
            return 2 * (decimal)Math.PI * Radius;
        }
    }
}
