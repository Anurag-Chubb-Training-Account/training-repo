//C# Collections — Intermediate Exercises

using Exercises2;

/*
// Exercise 1: Inventory Management
List<Product> products = new List<Product>
        {
            new Product { Id = 101, Name = "Laptop", Price = 55000, Quantity = 10 },
            new Product { Id = 102, Name = "Mouse", Price = 800, Quantity = 25 },
            new Product { Id = 103, Name = "Keyboard", Price = 1500, Quantity = 12 },
            new Product { Id = 104, Name = "Monitor", Price = 12000, Quantity = 1 },
            new Product { Id = 105, Name = "Webcam", Price = 3000, Quantity = 3 }
        };

// Using LINQ
Product newProduct = new Product
{
    Id = 106,
    Name = "Headphones",
    Price = 2500,
    Quantity = 8
};

//Any()   Checks whether a product with the given ID exists.
//FirstOrDefault()	Returns the first matching product or null.

// 1. Add a new product (ensuring unique ID)
if (products.Any(p => p.Id == newProduct.Id))
{
    Console.WriteLine("Product Id already exists");
}
else
{
    products.Add(newProduct);
    Console.WriteLine("Product added successfully.");
}

// 2. Search for a product by ID
int searchId = 102;

Product found = products.FirstOrDefault(p => p.Id == searchId);

if (found != null)
{
    Console.WriteLine($"Found: {found.Name}, Price: {found.Price}");
}
else
{
    Console.WriteLine("Product not found.");
}

// 3. Update quantity of a product
int updateId = 103;
Product updateProduct = products.FirstOrDefault(p => p.Id == updateId);

if (updateProduct != null)
{
    updateProduct.Quantity = 20;
    Console.WriteLine("Quantity updated.");
}

// 4. Remove product by Id
int removeId = 104;
Product removeProduct = products.FirstOrDefault(p => p.Id == removeId);

if(removeProduct != null)
{
    products.Remove(removeProduct);
    Console.WriteLine($"Product Removed with ID : {removeId}");
}

// 5. Display products with quantity below 5.

//Where() is a LINQ method in C# used to filter a collection based on a given condition.
//It returns all elements that satisfy the condition as an IEnumerable<T>.

var filteredProducts = products.Where(p => p.Quantity < 5);
foreach(Product p in filteredProducts)
{
    Console.WriteLine($"ID : {p.Id}, Name : {p.Name}, Price : {p.Price}, Quantity : {p.Quantity}");
}
Console.WriteLine();


// 6. Total Inventory Value
int total = products.Sum(p => p.Price * p.Quantity);
Console.WriteLine("Total Inventory Value : {0}", total);


//7. Most Expensive Product
Product expen = products.OrderByDescending(p => p.Price).FirstOrDefault();

if(expen != null)
{
    Console.WriteLine($"Most Expensive Product : {expen.Name}, Price : {expen.Price}");
}




// Without LINQ
// 1. Add a new product with unique ID
Product newProduct = new Product
{
    Id = 106,
    Name = "Headphones",
    Price = 2500,
    Quantity = 8
};

bool exists = false;

foreach (Product p in products)
{
    if (p.Id == newProduct.Id)
    {
        exists = true;
        break;
    }
}

if (!exists)
{
    products.Add(newProduct);
    Console.WriteLine("Product added successfully.");
}
else
{
    Console.WriteLine("Cannot add product. Duplicate ID exists.");
}

// 2. Search for a product by ID
int searchId = 102;
Product found = null;

foreach (Product p in products)
{
    if (p.Id == searchId)
    {
        found = p;
        break;
    }
}

if (found != null)
{
    Console.WriteLine($"Product Found: {found.Name}, Price: {found.Price}");
}
else
{
    Console.WriteLine("Product not found.");
}

// 3. Update quantity of a product
int updateId = 103;
bool updated = false;

foreach (Product p in products)
{
    if (p.Id == updateId)
    {
        p.Quantity = 20;
        updated = true;
        Console.WriteLine($"Quantity updated for {p.Name}.");
        break;
    }
}

if (!updated)
{
    Console.WriteLine("Cannot update. Product not found.");
}

// 4. Remove a product by ID
int removeId = 105;
Product removeProduct = null;

foreach (Product p in products)
{
    if (p.Id == removeId)
    {
        removeProduct = p;
        break;
    }
}

if (removeProduct != null)
{
    products.Remove(removeProduct);
    Console.WriteLine($"{removeProduct.Name} removed successfully.");
}
else
{
    Console.WriteLine("Cannot remove. Product not found.");
}

// 5. Display products with quantity below 5
Console.WriteLine("\nProducts with quantity below 5:");

bool lowStockFound = false;

foreach (Product p in products)
{
    if (p.Quantity < 5)
    {
        Console.WriteLine($"{p.Id} - {p.Name} - Quantity: {p.Quantity}");
        lowStockFound = true;
    }
}

if (!lowStockFound)
{
    Console.WriteLine("No products with low stock.");
}

// 6. Calculate total inventory value
int totalValue = 0;

foreach (Product p in products)
{
    totalValue += p.Price * p.Quantity;
}

Console.WriteLine($"\nTotal Inventory Value: {totalValue}");

// 7. Display most expensive product
if (products.Count > 0)
{
    Product expensive = products[0];

    foreach (Product p in products)
    {
        if (p.Price > expensive.Price)
        {
            expensive = p;
        }
    }

    Console.WriteLine("\nMost Expensive Product:");
    Console.WriteLine($"Name: {expensive.Name}");
    Console.WriteLine($"Price: {expensive.Price}");
}
else
{
    Console.WriteLine("No products available.");
}

*/









/*

// Exercise 2: Department Management
// Initialize departments
Dictionary<string, List<Employee>> departments = new Dictionary<string, List<Employee>>
        {
            {
                "IT", new List<Employee>
                {
                    new Employee { Id = 101, Name = "Rahul", Designation = "Developer" },
                    new Employee { Id = 102, Name = "Priya", Designation = "Tester" },
                    new Employee { Id = 103, Name = "Arjun", Designation = "Manager" }
                }
            },
            {
                "HR", new List<Employee>
                {
                    new Employee { Id = 104, Name = "Sneha", Designation = "HR Executive" },
                    new Employee { Id = 105, Name = "Kiran", Designation = "Recruiter" }
                }
            },
            {
                "Operations", new List<Employee>
                {
                    new Employee { Id = 106, Name = "Amit", Designation = "Analyst" },
                    new Employee { Id = 107, Name = "Neha", Designation = "Coordinator" }
                }
            }
        };

// Using LINQ

// 1. Add a new department
departments.Add("Finance", new List<Employee>());
Console.WriteLine("New department added.");

// 2. Add an employee to an existing department
Employee newEmployee = new Employee
{
    Id = 108,
    Name = "Rohit",
    Designation = "Accountant"
};

departments["Finance"].Add(newEmployee);

Console.WriteLine("Employee added to Finance.");



// 3. Search for an employee across all departments by ID
int findId = 102;
Employee emp = departments.Values.SelectMany(empList => empList).FirstOrDefault(emp => emp.Id == findId);

if(emp != null)
{
    Console.WriteLine($"Found Employee with Id : {emp.Id}, Name : {emp.Name}");
}
else
{
    Console.WriteLine("Employee not Found");
}


// 4. Transfer an employee from IT to HR
int transferId = 101;

Employee transferEmployee = departments["IT"]
    .FirstOrDefault(e => e.Id == transferId);

if (transferEmployee != null)
{
    departments["IT"].Remove(transferEmployee);
    departments["HR"].Add(transferEmployee);

    Console.WriteLine("Employee transferred from IT to HR.");
}

// 5. Display the employee count of each department
foreach(var dept in departments)
{
    Console.WriteLine($"Department : {dept.Key}, Employee Count : {dept.Value.Count}");
}

// 6. Identify the department with the highest employee count.
var dep = departments.OrderByDescending(d => d.Value.Count).FirstOrDefault();

if(departments.Count > 0)
    Console.WriteLine($"Department with highest Employee Count : {dep.Key}");
else
    Console.WriteLine("Dictionary is empty");


// 7.Display the total number of employees across all departments.
int totalEmployees = departments.Sum(d => d.Value.Count);
Console.WriteLine($"Total number of employees across all departments = {totalEmployees}");







// Without LINQ
// 1. Add a new department
string newDepartment = "Finance";

if (!departments.ContainsKey(newDepartment))
{
    departments.Add(newDepartment, new List<Employee>());
    Console.WriteLine("Finance department added successfully.");
}
else
{
    Console.WriteLine("Department already exists.");
}

// 2. Add an employee to an existing department
Employee newEmployee = new Employee
{
    Id = 108,
    Name = "Rohit",
    Designation = "Accountant"
};

string departmentName = "Finance";

if (departments.ContainsKey(departmentName))
{
    bool duplicate = false;

    foreach (var dept in departments)
    {
        foreach (Employee emp in dept.Value)
        {
            if (emp.Id == newEmployee.Id)
            {
                duplicate = true;
                break;
            }
        }

        if (duplicate)
            break;
    }

    if (!duplicate)
    {
        departments[departmentName].Add(newEmployee);
        Console.WriteLine("Employee added successfully to Finance.");
    }
    else
    {
        Console.WriteLine("Cannot add employee. Duplicate ID exists.");
    }
}
else
{
    Console.WriteLine("Department does not exist.");
}

// 3. Search for an employee across all departments by ID
int searchId = 103;
Employee found = null;
string foundDepartment = "";

foreach (var dept in departments)
{
    foreach (Employee emp in dept.Value)
    {
        if (emp.Id == searchId)
        {
            found = emp;
            foundDepartment = dept.Key;
            break;
        }
    }

    if (found != null)
        break;
}

if (found != null)
{
    Console.WriteLine($"\nEmployee Found: {found.Name}");
    Console.WriteLine($"Designation: {found.Designation}");
    Console.WriteLine($"Department: {foundDepartment}");
}
else
{
    Console.WriteLine("\nEmployee not found.");
}

// 4. Transfer an employee from IT to HR
int transferId = 101;

if (departments.ContainsKey("IT") && departments.ContainsKey("HR"))
{
    Employee transferEmployee = null;

    foreach (Employee emp in departments["IT"])
    {
        if (emp.Id == transferId)
        {
            transferEmployee = emp;
            break;
        }
    }

    if (transferEmployee != null)
    {
        departments["IT"].Remove(transferEmployee);
        departments["HR"].Add(transferEmployee);

        Console.WriteLine($"\n{transferEmployee.Name} transferred from IT to HR.");
    }
    else
    {
        Console.WriteLine("\nEmployee not found in IT.");
    }
}
else
{
    Console.WriteLine("\nIT or HR department does not exist.");
}

// 5. Display employee count of each department
Console.WriteLine("\nEmployee count by department:");

foreach (var dept in departments)
{
    Console.WriteLine($"{dept.Key}: {dept.Value.Count} employees");
}

// 6. Identify department with highest employee count
if (departments.Count > 0)
{
    string highestDepartment = "";
    int maxCount = -1;

    foreach (var dept in departments)
    {
        if (dept.Value.Count > maxCount)
        {
            maxCount = dept.Value.Count;
            highestDepartment = dept.Key;
        }
    }

    Console.WriteLine($"\nDepartment with highest employees: {highestDepartment}");
    Console.WriteLine($"Employee Count: {maxCount}");
}
else
{
    Console.WriteLine("\nNo departments available.");
}

// 7. Display total number of employees
int totalEmployees = 0;

foreach (var dept in departments)
{
    totalEmployees += dept.Value.Count;
}

Console.WriteLine($"\nTotal Employees: {totalEmployees}");



*/






// Exercise 3: Technical Support System

