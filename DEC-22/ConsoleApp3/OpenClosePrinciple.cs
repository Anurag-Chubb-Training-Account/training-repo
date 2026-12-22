using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3
{

    // The commented-out ReportService class below violates the Open/Closed Principle (OCP) because it requires modification of the class whenever a new report type is added. This means the class is not closed for modification, which goes against the OCP. Instead, we should design the system in a way that allows for extension without modifying existing code.

    //class ReportService
    //{
    //    public void Generate(string reportType)
    //    {
    //        if (reportType == "PDF")
    //        {
    //            Console.WriteLine("Generating PDF report");
    //        }
    //        else if (reportType == "Excel")
    //        {
    //            Console.WriteLine("Generating Excel report");
    //        }

    //        // for adding new functionality you change the code -- breaks the OCP
    //        else if (reportType == "CSV")
    //        {
    //            Console.WriteLine("Generating CSV report");
    //        }
    //    }
    //}


    // To adhere to the Open/Closed Principle, we can refactor the code by introducing an interface IReport and creating separate classes for each report type. This way, we can add new report types without modifying the existing code, thus keeping the ReportService class closed for modification but open for extension.

    interface IReport
    {
        void Generate();
    }

    class PdfReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating PDF report");
        }
    }

    class ExcelReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating Excel report");
        }
    }

    class CsvReport : IReport
    {
        public void Generate()
        {
            Console.WriteLine("Generating CSV report");
        }
    }


}
