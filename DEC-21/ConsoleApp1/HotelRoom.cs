using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class HotelRoom
    {
        public int RoomNumber { get; set; }

        public string RoomType { get; set; }

        public int PricePerNight { get; set; }

        public Boolean IsOccupied { get; set; }

        public void CheckIn()
        {
            if (!IsOccupied)
            {
                IsOccupied = true;
            }
        }

        public void CheckOut()
        {
            IsOccupied = false;
        }

        public void CalculateBill(int nights)
        {
            int totalBill = PricePerNight * nights;
            Console.WriteLine($"Total Bill for {nights} nights: {totalBill}");
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Room Number: {RoomNumber}");
            Console.WriteLine($"Room Type: {RoomType}");
            Console.WriteLine($"Price Per Night: {PricePerNight}");
            Console.WriteLine($"Is Occupied: {IsOccupied}");
            Console.WriteLine();
        }
    }
}
