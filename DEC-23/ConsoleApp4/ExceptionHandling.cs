using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp4
{
    internal class ExceptionHandling
    {
        public static void Call() { 
            try
            {
                int a = 100;
                int b = 0;

                int result = a / b;
                // 1000 records -- they are in memory
                // some LINQ Statements
                // Exception

                Console.WriteLine(result);
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: " + ex.Message);
            }
            finally
            {
                // Freeing up your memory
                Console.WriteLine("Execution completed");
            }

            Console.WriteLine("Application continues...");
        }
    }
}
