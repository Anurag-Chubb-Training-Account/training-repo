using System;
using System.Collections.Generic;
using System.Text;
// Exercise 2: Warehouse Inventory
namespace Exercises
{
    internal class Inventory
    {
        public int ItemId { get; set; }

        public string ItemName { get; set; }

        private int quantity;

        public int AvailableQuantity
        {
            get
            {
                return quantity;
            }
            
        }

        public Inventory()
        {
            ItemId = 0;
            ItemName = "";
            quantity = 0;
        }

        public void AddStock(int quant)
        {
            if(quant <= 0)
            {
                Console.WriteLine("Invalid quantity. Please enter a positive value.");
                return;
            }

            quantity += quant;
            Console.WriteLine("Stock added successfully.");
        }

        public void RemoveStock(int quant)
        {
            if (quant <= 0)
            {
                Console.WriteLine("Invalid quantity. Please enter a positive value.");
                return;
            }

            if (quant > quantity)
            {
                Console.WriteLine("Insufficient stock. Cannot remove more than available quantity.");
                return;
            }

            quantity -= quant;
            Console.WriteLine("Stock removed successfully.");
        }

        public void DisplayStock()
        {
            Console.WriteLine($"Item ID: {ItemId}");
            Console.WriteLine($"Item Name: {ItemName}");
            Console.WriteLine($"Available Quantity: {AvailableQuantity}");
            Console.WriteLine();
        }
    }
}
