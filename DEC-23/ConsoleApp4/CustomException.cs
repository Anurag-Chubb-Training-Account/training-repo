using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp4
{
    class InsufficientStockException : Exception
    {
        public InsufficientStockException(string message)
            : base(message)
        {
        }
    }
    class CustomException
    {
        public static void PlaceOrder(int quantity)
        {
            int availableStock = 10;

            if (quantity > availableStock)
            {
                throw new InsufficientStockException(
                    "Requested quantity exceeds available stock");
            }

            Console.WriteLine("Order placed successfully");
        }

        public static void Call()
        {
            try
            {
                PlaceOrder(15);
            }
            catch (InsufficientStockException ex)
            {
                Console.WriteLine(ex.Message);
            }
        }
    }
}
