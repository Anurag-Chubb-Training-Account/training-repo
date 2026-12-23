using ConsoleApp4;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;
using System.Xml.Linq;
using static System.Net.Mime.MediaTypeNames;

namespace ConsoleApp4
{

    public static class StringExtensions // Rule 1 : the class should be static, Rule 2 : the method to be added should be static
    {
        public static int WordCount(this string value) // Rule 3: here the 1st parameter indicates the class to which you want to add this method.
        {
            return value.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
        }
    }
}


//In C#, extension methods allow you to add new methods to an existing class or type without modifying its original source code or creating a derived class.

//For example, you can add a custom method called WordCount() to the existing string type.


//Rule 1: The class must be static
//public static class StringExtensions


//The class containing extension methods must be declared static.
//Rule 2: The method must be static
//public static int WordCount(...)


//An extension method must also be static.
//Rule 3: The first parameter must use this
//this string value


//This is the most important part.
//- this tells C# that we want to extend an existing type.
//- string indicates which type we want to extend.
//- value represents the string object on which the method will be called.
//So, we are adding the WordCount() method to the existing string type.
//2. How do we use this extension method?
//Normally, we can call it like this:
//string message = "Hello World from CSharp";

//int count = StringExtensions.WordCount(message);

//Console.WriteLine(count);


//Output:
//4


//But the main advantage of extension methods is that we can call them directly on the string object:
//string message = "Hello World from CSharp";

//int count = message.WordCount();

//Console.WriteLine(count);


//Output:
//4


//Notice:
//message.WordCount();


//Even though WordCount() was not originally part of the built-in string class, C# allows us to call it as if it were an instance method.



//StringSplitOptions.RemoveEmptyEntries tells the Split() method to ignore empty strings when splitting the sentence.

//Let's understand with an example.
//Without RemoveEmptyEntries
//string text = "Hello  World";

//string[] words = text.Split(' ');

//Console.WriteLine(words.Length);


//Output:
//3


//Why 3?

//There are two consecutive spaces between Hello and World.

//The split creates:
//["Hello", "", "World"]


//The middle element is an empty string.
//With RemoveEmptyEntries
//string text = "Hello  World";

//string[] words = text.Split(
//    ' ',
//    StringSplitOptions.RemoveEmptyEntries
//);

//Console.WriteLine(words.Length);


//Output:
//2


//Now the empty string is removed:
//["Hello", "World"]StringSplitOptions.RemoveEmptyEntries tells the Split() method to ignore empty strings when splitting the sentence.

//Let's understand with an example.
//Without RemoveEmptyEntries
//string text = "Hello  World";

//string[] words = text.Split(' ');

//Console.WriteLine(words.Length);


//Output:
//3


//Why 3?

//There are two consecutive spaces between Hello and World.

//The split creates:
//["Hello", "", "World"]


//The middle element is an empty string.
//With RemoveEmptyEntries
//string text = "Hello  World";

//string[] words = text.Split(
//    ' ',
//    StringSplitOptions.RemoveEmptyEntries
//);

//Console.WriteLine(words.Length);


//Output:
//2


//Now the empty string is removed:
//["Hello", "World"]