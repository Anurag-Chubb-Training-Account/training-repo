using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{

class Library
    {
        private int availableBooks = 50; // Read only

        public int AvailableBooks
        {
            get
            {
                return availableBooks;
            }
        }

        public void AddBooks(int quantity)
        {
            if (quantity > 0)
            {
                availableBooks += quantity;
            }
            else
            {
                Console.WriteLine("Invalid quantity");
            }
        }

        public void BorrowBooks(int quantity)
        {
            if (quantity > 0 && quantity <= availableBooks)
            {
                availableBooks -= quantity;
            }
            else
            {
                Console.WriteLine("Invalid quantity or insufficient books");
            }
        }
    }
}


/*
 code demonstrates Encapsulation because it combines data (fields) and methods inside a class and restricts direct access to the data.

Let's understand how.
1. Data hiding using private
private int availableBooks = 50;


- availableBooks is declared as private.
- It cannot be accessed or modified directly from outside the Library class.
For example, this is not allowed:
Library library = new Library();

library.availableBooks = 100; // Error


This protects the internal data from uncontrolled modifications.
2. Controlled access using a public property
public int AvailableBooks
{
    get
    {
        return availableBooks;
    }
}


- The public property allows outside code to read the number of available books.
- It has only a get accessor, so outside code cannot directly change the value.
For example:
Console.WriteLine(library.AvailableBooks); // Allowed

library.AvailableBooks = 100; // Error


3. Controlled modification using public methods
Adding books:
public void AddBooks(int quantity)
{
    if (quantity > 0)
        availableBooks += quantity;
    else
        Console.WriteLine("Invalid quantity");
}


Borrowing books:
public void BorrowBooks(int quantity)
{
    if (quantity > 0 && quantity <= availableBooks)
        availableBooks -= quantity;
    else
        Console.WriteLine("Invalid quantity or insufficient books");
}


These methods ensure that the data is modified only when the given conditions are satisfied.


private provides data hiding, while public properties and methods provide controlled access.
 */
