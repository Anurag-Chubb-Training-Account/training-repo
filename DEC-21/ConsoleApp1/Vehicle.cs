using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Vehicle
    {
        public int Speed { get; set; }

        public int RegistrationNumber { get; set; }

        public string Model { get; set; }

        public string Brand { get; set; }

        public Vehicle(int speed, int registrationNumber, string model, string brand)
        {
            Speed = speed;
            RegistrationNumber = registrationNumber;
            Model = model;
            Brand = brand;
        }

        public void Accelerate(int value)
        {
            Speed += value;
        }

        public void Brake(int value)
        {
            Speed -= value;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Speed: {Speed}");
            Console.WriteLine($"Registration Number: {RegistrationNumber}");
            Console.WriteLine($"Model: {Model}");
            Console.WriteLine($"Brand: {Brand}");
            Console.WriteLine();
        }

    }
}
