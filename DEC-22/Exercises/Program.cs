
using Exercises;

// C# – Object-Oriented Programming Exercises
// Exercise 1:  Hospital Patient Management


//Patient p1 = new Patient();
//p1.DisplayDetails();

//Patient p2 = new Patient(1, "John Doe", 30, 5, 100);
//p2.DisplayDetails();

//Patient p3 = new Patient(2, "Jane Smith", 25, 3, 150);
//p3.DisplayDetails();


// Exercise 2: Warehouse Inventory
//Inventory inv = new Inventory();
//inv.ItemId = 101;
//inv.ItemName = "Laptop";
//inv.AddStock(50);

//inv.DisplayStock();

//inv.RemoveStock(20);
//inv.DisplayStock();

//inv.RemoveStock(40); // Attempt to remove more than available
//inv.DisplayStock();


// Exercise 3: Transport Management
//Vehicle[] vehicles =
//           {
//                new Car("OD02AB1234", "Hyundai", "Creta", 4),
//                new Bike("OD02CD5678", "Honda", "Activa", 110),
//                new Bus("OD02EF9012", "Tata", "Starbus", 50)
//            };

//// Invoke overridden Start() methods
//foreach (Vehicle v in vehicles)
//{
//    Console.WriteLine(v.VehicleNumber + " - " + v.Brand + " " + v.Model);
//    v.Start();
//    Console.WriteLine();
//}


// Exercise 4: Shape Calculator
//Shape[] shapes =
//{
//    new Circle(5),
//    new Rectangle(4, 6),
//    new Square(2.5m)
//};

//foreach(Shape shape in shapes)
//{
//    Console.WriteLine($"Shape: {shape.GetType().Name}");
//    Console.WriteLine($"Area: {shape.CalculateArea()}");
//    Console.WriteLine($"Perimeter: {shape.CalculatePerimeter()}");
//    Console.WriteLine();
//}

//Shape sh = new Shape(); // This line will cause a compilation error since Shape is abstract and cannot be instantiated.


// Exercise 5: File Storage System
IFileStorage[] storages =
{
    new LocalFileStorage(),
    new AzureFileStorage(),
    new AwsFileStorage()
};

FileManager fm = new FileManager();

string fileName = "sample.txt";

string[] fileNames =
{
    "example1.txt",
    "example2.txt",
    "example3.txt"
};

foreach(IFileStorage storage in storages)
{
    fm.Upload(storage, fileName);
    fm.Upload(storage, fileNames);
}


















// C# Practice Exercises — List and Dictionary
// Exercise 1:
/*
List<string> ls = new List<string>() {"Rahul", "Priya", "Arjun", "Sneha", "Kiran"};

//1.
ls.Add("Raman");
ls.Add("Raghav");

//2.
ls.Insert(2, "Ronit");

//3.
ls.Remove("Arjun");

//4.
int index = ls.IndexOf("Priya");
ls[index] = "Anjali";

//5.
bool cond = ls.Contains("Sneha");
Console.WriteLine("Sneha Exists: {0}", cond);

//6.
ls.Sort();

//7.
foreach(string name in ls)
{
    Console.WriteLine(name);
}

Console.WriteLine($"Total number of names: {ls.Count}");
*/



// Exercise 2:
/*
Dictionary<string, int> prod = new Dictionary<string, int>()
{
    { "Laptop", 55000},
    { "Mouse", 8000 },
    { "Keyboard", 1500 },
    { "Monitor", 12000 },
    { "Headphones", 2500 }
};

//1.
prod.Add("Webcam", 3000);

//2.
prod["Laptop"] = 52000;

//3.
prod.Remove("Mouse");

//4.
Console.WriteLine($"Price of Monitor: {prod["Monitor"]}");

//5.
bool exists = prod.ContainsKey("Printer");
Console.WriteLine($"Printer Exists: {exists}");

//6.
bool added = prod.TryAdd("Keyboard", 2000);
Console.WriteLine($"Keyboard Added: {added}");

//7.
if(prod.TryGetValue("Printer", out int p))
{
    Console.WriteLine($"Price of Printer: {p}");
}
else
{
    Console.WriteLine("Printer not found.");
}

//8.
foreach (var item in prod)
{
    Console.WriteLine($"Product: {item.Key}, Price: {item.Value}");
}

//9.
Console.WriteLine($"Total number of products: {prod.Count}");

*/





// Exercise 3:
//Dictionary<string, List<string>> dept = new Dictionary<string, List<string>>()
//{
//    { "IT", new List<string>() { "Rahul", "Priya", "Arjun" } },
//    { "HR", new List<string>() { "Sneha", "Kiran" } },
//    { "Finance", new List<string>() { "Amit", "Neha" } }
//};


////1.
//dept["IT"].Add("Raghav");

////2.
//dept["HR"].Remove("Kiran");

////3.
//dept.Add("Marketing", new List<string>() { "Raman", "Rohit" });

////4.
//Console.WriteLine("IT Employees:");
//foreach (var itemp in dept["IT"])
//{
//    Console.WriteLine(itemp);
//}
//Console.WriteLine();

////5.
//foreach (var d in dept)
//{
//    Console.WriteLine($"Department: {d.Key}, Employee Count: {d.Value.Count}");
//}
//Console.WriteLine();

////6.
//foreach(var d in dept)
//{
//    Console.WriteLine($"Department: {d.Key}");
//    foreach (var emp in d.Value)
//    {
//        Console.WriteLine(emp);
//    }
//    Console.WriteLine();
//}
