using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Book
    {
        public int BookId { get; set; }

        public string Title { get; set; }

        public string Author { get; set; }

        public Boolean IsAvailable { get; set; }

        public void BorrowBook()
        {
            if (IsAvailable)
            {
                IsAvailable = false;
            }
        }

        public void ReturnBook()
        {
            IsAvailable = true;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Book ID: {BookId}");
            Console.WriteLine($"Title: {Title}");
            Console.WriteLine($"Author: {Author}");
            Console.WriteLine($"Is Available: {IsAvailable}");
            Console.WriteLine();
        }
    }
}
