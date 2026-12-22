using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class AwsFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine(fileName + " stored in Aws Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine(fileName + " removed from Aws Storage");
        }
    }
}
