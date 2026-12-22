using System;
using System.Collections.Generic;
using System.Text;
// Exercise 5: File Storage System
namespace Exercises
{
    internal interface IFileStorage
    {
        public void Save(string fileName);

        public void Delete(string fileName);
    }
}
