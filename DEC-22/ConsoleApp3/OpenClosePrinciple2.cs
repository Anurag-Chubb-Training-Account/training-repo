using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3
{
    class ReportService
    {
        public void GenerateReport(IReport report)
        {
            report.Generate();
        }
    }
}
