using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    interface IPrintable
    {
        void Print();
    }

    interface ISavable
    {
        void Save();
    }

    // Inheriting from two interfaces
    interface IDocument : IPrintable, ISavable
    {
        void Open();
    }

    class WordDocument : IDocument
    {
        public void Print()
        {
            Console.WriteLine("Printing document");
        }

        public void Save()
        {
            Console.WriteLine("Saving document");
        }

        public void Open()
        {
            Console.WriteLine("Opening document");
        }
    }
}
