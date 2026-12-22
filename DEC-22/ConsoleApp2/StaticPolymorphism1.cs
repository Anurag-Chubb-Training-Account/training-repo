using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    class Calculator
    {
        public int Add(int a, int b)
        {
            return a + b;
        }

        public int Add(int a, int b, int c)
        {
            return a + b + c;
        }

        public double Add(double a, double b)
        {
            return a + b;
        }

        public int Sub(int a, int b)
        {
            return a - b;
        }

        public int Sub(int a, int b, int c)
        {
            return a - b - c;
        }

        public double Sub(double a, double b)
        {
            return a - b;
        }

        public int Mul(int a, int b)
        {
            return a * b;
        }

        public double Mul(double a, double b)
        { 
            return a * b;
        }

        public int Div(int a, int b)
        {
            return a / b;
        }

        public double Div(double a, double b)
        {
            return a / b;
        }
    }
}


//In C#, method overloading means defining multiple methods with the same name in the same class but with different parameter lists.
//Conditions for method overloading
//At least one of the following must be different:
//1.Number of parameters
   
//   Add(int a, int b) and Add(int a, int b, int c)
//2. Type of parameters
   
//   Add(int a, int b) and Add(double a, double b)
//3. Order of parameter types
   
//   Display(int a, string b) and Display(string a, int b)
//Important conditions
//- Method names must be the same.
//- The parameter list must be different.
//- Changing only the return type is NOT method overloading.
//- Changing only parameter names is NOT method overloading.
//- Changing only access modifiers is NOT method overloading.
//Example of invalid overloading
//public int Add(int a, int b)
//{
//    return a + b;
//}

//public double Add(int a, int b)
//{
//    return a + b;
//}
//This gives a compilation error because only the return type is different.

//Remember: Method overloading is an example of compile-time (static) polymorphism because the compiler determines which method to call based on the arguments passed.
