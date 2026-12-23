using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp4
{
    internal class ExceptionHandling2
    {
        public static void Call()
        {
            try
            {
                Console.Write("Enter a number: ");

                int number = int.Parse(Console.ReadLine()!);

                int result = 100 / number;

                Console.WriteLine("Result: " + result);
            }
            catch (FormatException)
            {
                Console.WriteLine("Please enter a valid integer");
            }
            catch (DivideByZeroException)
            {
                Console.WriteLine("Cannot divide by zero");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Unexpected error: " + ex.Message);
            }
            finally
            {
                Console.WriteLine("Operation completed");
            }
        }
    }
}

//The! is called the null - forgiving operator in C#.

//Why do we use it?
//- Console.ReadLine() returns a string? (a string that could be null).
//-int.Parse() expects a non - null string.
//- The ! tells the compiler: "Assume this value is not null. I know what I'm doing."
//Without!
//int number = int.Parse(Console.ReadLine());


//The compiler may show a nullable warning because Console.ReadLine() could return null.
//Important points
//1. ! only suppresses the compiler's nullable warning.
//2. It does NOT check whether the value is null.
//3. It does NOT prevent runtime exceptions.
//Remember: !does not mean "not" here. It means null-forgiving operator.
