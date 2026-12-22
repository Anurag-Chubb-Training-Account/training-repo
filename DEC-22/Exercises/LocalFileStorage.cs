using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class LocalFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine(fileName + " stored in Local Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine(fileName + " removed from Local Storage");
        }
    }
}
