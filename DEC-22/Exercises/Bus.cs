using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class Bus: Vehicle
    {
        public int SeatingCapacity { get; set; }

        public Bus(string vehicleNumber, string brand, string model, int seatingCapacity) : base(vehicleNumber, brand, model)
        {
            SeatingCapacity = seatingCapacity;
        }

        public override void Start()
        {
            Console.WriteLine("Bus engine started");
        }
    }
}
