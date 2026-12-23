using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp4
{
    internal class Delegate2
    {
        public delegate double DeliveryCharge(double distance);

        public static double StandardDelivery(double distance)
        {
            return distance * 10;
        }

        public static double ExpressDelivery(double distance)
        {
            return distance * 20;
        }

        public static void ProcessDelivery(double distance, DeliveryCharge calculate)
        {
            double charge = calculate(distance);

            Console.WriteLine("Delivery charge: " + charge);
        }

        public static void Call()
        {
            ProcessDelivery(15, StandardDelivery);

            ProcessDelivery(15, ExpressDelivery);
        }
    }
}

//A delegate in C# is a type that holds a reference to a method. It allows us to pass methods as arguments to other methods and invoke them when required.

//In your example, delegates are used to pass different delivery charge calculation methods to the same ProcessDelivery() method.