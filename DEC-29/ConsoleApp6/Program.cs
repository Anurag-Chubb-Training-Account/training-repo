/*1.
using Microsoft.Data.SqlClient;
using System;
using static System.Runtime.InteropServices.JavaScript.JSType;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        try
        {
            using SqlConnection connection = new SqlConnection(connectionString);

            Console.WriteLine("Before Open: " + connection.State);

            connection.Open();

            Console.WriteLine("Connected successfully");

            Console.WriteLine("After Open: " + connection.State);

            connection.Close();

            Console.WriteLine("After Close: " + connection.State);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }
    }
}

//ADO.NET(ActiveX Data Objects.NET) is a data access technology in .NET used to connect applications to databases, execute SQL queries, and retrieve, insert, update, or delete records.

//In simple words, ADO.NET allows your C# application to communicate directly with a database such as SQL Server.

*/




/* 2.
using System;
using System.Data;
using Microsoft.Data.SqlClient;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        string query = @"INSERT INTO Products (Name, Price, Quantity)
                         VALUES (@Name, @Price, @Quantity)"; // parameterised query
        
        //@ in line 62 is used when we want to write multiple lines inside the quotes
        //@ in line 63 is for dynamic values

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@Name", SqlDbType.NVarChar, 100).Value = "Monitor";

        command.Parameters.Add("@Price", SqlDbType.Int).Value = 12000;

        command.Parameters.Add("@Quantity", SqlDbType.Int).Value = 5;

        int rows = command.ExecuteNonQuery();

        Console.WriteLine("Rows inserted: " + rows);
    }
}

*/



/* 3.
using System;
using Microsoft.Data.SqlClient;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        string query = "SELECT Id, Name, Price, Quantity FROM Products";

        using SqlCommand command =
            new SqlCommand(query, connection);

        using SqlDataReader reader = command.ExecuteReader(); // for insert, update, delete -- ExecuteNonQuery()
        // for select it is ExecuteReader(). it points to one row at a time.

        while (reader.Read()) // iterates through the rows
        {
            int id = reader.GetInt32(0);

            string name = reader.GetString(1);

            int price = reader.GetInt32(2);

            int quantity = reader.GetInt32(3);

            Console.WriteLine($"{id} - {name} - {price} - {quantity}");
        }
    }
}

*/


/* 4.
using System;
using System.Data;
using Microsoft.Data.SqlClient;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        using SqlTransaction transaction =
            connection.BeginTransaction();

        try
        {
            // Step 1: Reduce product quantity

            string updateQuery = @"UPDATE Products
                                   SET Quantity = Quantity - @Quantity
                                   WHERE Id = @ProductId
                                   AND Quantity >= @Quantity";

            using SqlCommand updateCommand =
                new SqlCommand(updateQuery, connection, transaction);

            updateCommand.Parameters.Add("@Quantity", SqlDbType.Int).Value = 2;
            updateCommand.Parameters.Add("@ProductId", SqlDbType.Int).Value = 1;

            int rows = updateCommand.ExecuteNonQuery();

            if (rows == 0)
            {
                throw new Exception("Product not found or insufficient stock");
            }

            Console.WriteLine("Product quantity reduced");

            // Step 2: Insert order

            string insertQuery = @"INSERT INTO Orders
                                   (OrderNumber, ProductId, Quantity)
                                   VALUES (@OrderNumber, @ProductId, @Quantity)";

            using SqlCommand insertCommand =
                new SqlCommand(insertQuery, connection, transaction);

            insertCommand.Parameters.Add("@OrderNumber", SqlDbType.NVarChar, 20).Value = "ORD101";
            insertCommand.Parameters.Add("@ProductId", SqlDbType.Int).Value = 1;
            insertCommand.Parameters.Add("@Quantity", SqlDbType.Int).Value = 2;

            insertCommand.ExecuteNonQuery();

            Console.WriteLine("Order created");

            // Both operations succeeded

            transaction.Commit();

            Console.WriteLine("Transaction committed successfully");
        }
        catch (Exception ex)
        {
            transaction.Rollback();

            Console.WriteLine("Error: " + ex.Message);
            Console.WriteLine("Transaction rolled back");
        }
    }
}
*/



/* 5.
using System;
using System.Data;
using Microsoft.Data.SqlClient;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        Console.Write("Enter product name: ");

        string name = Console.ReadLine()!;

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        string query =
            "SELECT * FROM Products WHERE Name = @Name";

        using SqlCommand command =
            new SqlCommand(query, connection);

        command.Parameters.Add("@Name", SqlDbType.NVarChar, 100).Value = name;

        using SqlDataReader reader =
            command.ExecuteReader();

        if (!reader.HasRows)
        {
            Console.WriteLine("No products found");
        }

        while (reader.Read())
        {
            Console.WriteLine(
                $"{reader["Name"]} - {reader["Price"]}"
            );
        }
    }
}


//SQL Injection occurs when a user enters SQL code as input, and the application directly combines that input with a SQL query.

//Let's understand using your example.
//1. Vulnerable C# code
//Console.WriteLine("Enter product name:");
//string name = Console.ReadLine();

//string command =
//    "SELECT * FROM Products WHERE Name = '" + name + "';";


//Suppose the user enters:
//Laptop


//The generated SQL query becomes:
//SELECT* FROM Products WHERE Name = 'Laptop';


//This works normally.
//2. SQL Injection example
//Now suppose a malicious user enters:
//' OR '1'='1


//The generated query becomes:
//SELECT* FROM Products
//WHERE Name = '' OR '1'='1';


//Notice:
//-'' represents an empty string.
//- '1'='1' is always TRUE.
//- Therefore, the WHERE condition is true for every row.
//Result: The query may return all products instead of only the requested product.
//3. How to prevent SQL Injection?
//Use parameterized queries instead of string concatenation.
//string name = Console.ReadLine();

//string command =
//    "SELECT * FROM Products WHERE Name = @name";

//using SqlCommand cmd = new SqlCommand(command, connection);

//cmd.Parameters.AddWithValue("@name", name);


//Here, @name is treated as a parameter value, not executable SQL code.

*/

using System;
using Dapper;
using Microsoft.Data.SqlClient;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Price { get; set; }
    public int Quantity { get; set; }
}

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=TrainingDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection =
            new SqlConnection(connectionString);

        connection.Open();

        // 1. CREATE


        /// ADO.NET - Legacy -- 2005 -- 
        /// DAPPER
        /// ENTITY FRAMEWORK CORE -- so many unnecessary joins and gets un data

        string insertQuery = @"INSERT INTO Products (Name, Price, Quantity)
                               OUTPUT INSERTED.Id
                               VALUES (@Name, @Price, @Quantity)";

        int id = connection.QuerySingle<int>(insertQuery, new
        {
            Name = "Webcam",
            Price = 3000,
            Quantity = 10
        });

        Console.WriteLine("Product created with ID: " + id);

        // 2. READ ALL

        var products = connection.Query<Product>("SELECT * FROM Products ORDER BY Id");

        Console.WriteLine("\nAll Products:");

        foreach (var product in products)
        {
            Console.WriteLine(
                $"{product.Id} - {product.Name} - {product.Price} - {product.Quantity}");
        }

        // 3. UPDATE

        int updated = connection.Execute(
            "UPDATE Products SET Price = @Price WHERE Id = @Id",
            new { Price = 3500, Id = id });

        Console.WriteLine("\nRows updated: " + updated);

        // 4. READ BY ID

        var item = connection.QuerySingleOrDefault<Product>(
            "SELECT * FROM Products WHERE Id = @Id",
            new { Id = id });

        if (item != null)
        {
            Console.WriteLine($"{item.Name} - {item.Price}");
        }

        // 5. DELETE

        int deleted = connection.Execute(
            "DELETE FROM Products WHERE Id = @Id",
            new { Id = id });

        Console.WriteLine("\nRows deleted: " + deleted);
    }
}



