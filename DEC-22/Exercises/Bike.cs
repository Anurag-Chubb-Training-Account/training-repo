using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class Bike : Vehicle
    {
        public int EngineCapacity { get; set; }

        public Bike(string vehicleNumber, string brand, string model, int engineCapacity)
            : base(vehicleNumber, brand, model)
        {
            EngineCapacity = engineCapacity;
        }

        public override void Start()
        {
            Console.WriteLine("Bike engine started");
        }
    }
}
