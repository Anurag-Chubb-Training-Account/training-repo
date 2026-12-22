using System;
using System.Collections.Generic;
using System.Text;

namespace Exercises
{
    internal class AzureFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine(fileName + " stored in Azure Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine(fileName + " removed from Azure Storage");
        }
    }
}
