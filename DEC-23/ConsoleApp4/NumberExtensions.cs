using System;
namespace ConsoleApp4
{
    public static class NumberExtensions
    {
        public static bool IsEven(this int number) // number is the parameter that receives the value of the integer on which the extension method is called.
        {
            return number % 2 == 0;
        }

        public static int Square(this int number)
        {
            return number * number;
        }

        public static bool IsPositive(this int number)
        {
            return number > 0;
        }
    }

    class Prog
    {
        public static void Call()
        {
            int number = 10;

            Console.WriteLine("Even: " + number.IsEven());

            Console.WriteLine("Square: " + number.Square());

            Console.WriteLine("Positive: " + number.IsPositive());
        }
    }
}