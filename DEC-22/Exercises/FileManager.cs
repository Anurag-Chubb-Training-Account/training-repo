using System;
using System.Collections.Generic;
using System.IO.Enumeration;
using System.Text;

namespace Exercises
{
    internal class FileManager
    {
        public void Upload(IFileStorage storage, string fileName)
        {
            storage.Save(fileName);
        }

        public void Upload(IFileStorage storage, string[] fileNames)
        {
            foreach(string fileName in fileNames)
            {
                storage.Save(fileName);
            }
        }
    }
}
