//using ConsoleApp1;
using ConsoleApp2;

//1.
//Employee emp1 = new Employee(
//            101, "Rahul", "IT", 50000
//        );

//emp1.DisplayDetails();

//Employee emp2 = new Employee(
//    102, "Priya", "HR", 45000
//);

//emp2.DisplayDetails();




//2.
//Employee2 emp = new Employee2();

//emp.Salary = 50000;

//Console.WriteLine(emp.Salary);

//emp.Salary = -20000;

//Console.WriteLine(emp.Salary);



//3.
//Library library = new Library();

//Console.WriteLine(library.AvailableBooks);

//library.AddBooks(10);

//Console.WriteLine(library.AvailableBooks);

//library.BorrowBooks(20);

//Console.WriteLine(library.AvailableBooks);

//library.BorrowBooks(100);

//Console.WriteLine(library.AvailableBooks);


//4.
//Developer dev = new Developer();

//dev.Id = 101;
//dev.Name = "Rahul";
//dev.Salary = 60000;
//dev.ProgrammingLanguage = "C#";

//dev.DisplayDetails();
//dev.WriteCode();

//Console.WriteLine();

//Manager mgr = new Manager();

//mgr.Id = 102;
//mgr.Name = "Priya";
//mgr.Salary = 90000;
//mgr.TeamSize = 10;

//mgr.DisplayDetails();
//mgr.ManageTeam();


//5. 
//Developer2 dev = new Developer2("Rahul");
//Console.WriteLine(dev.Name);

//6.
//Calculator calc = new Calculator();

//Console.WriteLine(calc.Add(10, 20)); // Compile time -- Static Polymorphism

//Console.WriteLine(calc.Add(10, 20, 30));

//Console.WriteLine(calc.Add(10.5, 20.5));

//Console.WriteLine(calc.Sub(20, 10));

//Console.WriteLine(calc.Sub(30, 20, 10));

//Console.WriteLine(calc.Sub(20.9, 10.1));

//Console.WriteLine(calc.Mul(10, 20));

//Console.WriteLine(calc.Mul(20.1, 10));

//Console.WriteLine(calc.Div(7, 3));

//Console.WriteLine(calc.Div(7, 3));


//7.
//Employee5 emp1 = new Employee5();
//Employee5 emp2 = new Developer();
//Employee5 emp3 = new Manager2();
//Employee5 emp4 = new Tester();

//emp1.Work();
//emp2.Work();
//emp3.Work();
//emp4.Work();



// 8.
//Report report1 = new PdfReport();
//report1.Title = "Employee Report";

//report1.DisplayTitle();
//report1.Generate();

//Report report2 = new ExcelReport();
//report2.Title = "Attendance Report";

//report2.DisplayTitle();
//report2.Generate();

//Report report3 = new CsvReport();
//report3.Title = "Inventory Report";

//report3.DisplayTitle();
//report3.Generate();


// 9.interface 1
//INotification notification;

//notification = new EmailNotification();
//notification.Send("Welcome to the application");

//notification = new SmsNotification();
//notification.Send("Welcome to the application");

//notification = new WhatsAppNotification();
//notification.Send("Welcome to the application");



//10.interface2
//IDocument doc = new WordDocument();

//doc.Open();
//doc.Print();
//doc.Save();

//ISavable doc2 = new WordDocument();
//doc2.Open();
//doc2.Print();
//doc2.Save();

//this will give compile-time errors for Open() and Print(), but Save() will work.

//The reason is that doc2 is an ISavable reference. It can access only the methods declared in the ISavable interface, even though the actual object is a WordDocument.
//- doc2.Open() → Error (belongs to IDocument)
//- doc2.Print() → Error (belongs to IPrintable)
//- doc2.Save() → Works (belongs to ISavable)


//11. Interface 3
IEmployee dev = new Developer4();

dev.Name = "Rahul";
dev.Work();

// Accessing the property
Console.WriteLine(dev.Name);

// Accessing the constant
Console.WriteLine(IEmployee.MaxEmployees);

// Accessing the static field
IEmployee.EmployeeCount = 10;
Console.WriteLine(IEmployee.EmployeeCount);

// Accessing the static property
IEmployee.CompanyName = "CHUBB India";
Console.WriteLine(IEmployee.CompanyName);

// Calling the static method
IEmployee.DisplayCompany();

// Calling the default implementation
IEmployee emp = dev;
/*
 1. dev is a reference variable pointing to a Developer object.
2. emp is another reference variable pointing to the same Developer object.
3. No new object is created.
4. Both variables refer to the same object in memory.
Example:
IEmployee emp = dev;

emp.Name = "Amit";

Console.WriteLine(dev.Name); // Amit


Changing Name through emp also changes what you see through dev because both references point to the same object.
 */
emp.Display();



