using System;
using System.Collections.Generic;
using System.Text;

//Exercise 3: Transport Management
namespace Exercises
{
    internal class Vehicle
    {
        public string VehicleNumber { get; set; }
        public string Brand { get; set; }

        public string Model { get; set; }

        public Vehicle(string vehicleNumber, string brand, string model)
        {
            VehicleNumber = vehicleNumber;
            Brand = brand;
            Model = model;
        }
        public virtual void Start()
        {
            Console.WriteLine($"Vehicle started.");
        }
    }
}
