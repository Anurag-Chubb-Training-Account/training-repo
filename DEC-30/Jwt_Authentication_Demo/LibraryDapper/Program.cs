
using Dapper;
using LibraryDapper;
using Microsoft.Data.SqlClient;

class Program
{
    static string connectionString =
        @"Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

    static void Main()
    {
        // 1. OBJECT MAPPING
        ReadAllBooks();

        // 2. READ BY ID
        ReadBookById();

        // 3. INSERT AND UPDATE
        int bookId = InsertBook();
        UpdateBook(bookId);

        // 4. DELETE
        DeleteBook(bookId);

        // 5. ASYNCHRONOUS OPERATIONS
        AsyncOperations().GetAwaiter().GetResult();
    }

    // 1. OBJECT MAPPING
    static void ReadAllBooks()
    {
        using SqlConnection con = new SqlConnection(connectionString);

        con.Open();

        string query = "SELECT * FROM Books";

        IEnumerable<Book> books = con.Query<Book>(query);

        Console.WriteLine("\nALL BOOKS");

        foreach (Book book in books)
        {
            Console.WriteLine(
                $"{book.Id} | {book.Title} | " +
                $"{book.Category} | {book.AvailableCopies}"
            );
        }
    }

    // 2. READ BY ID
    static void ReadBookById()
    {
        Console.Write("\nEnter book ID: ");

        int id = Convert.ToInt32(Console.ReadLine());

        using SqlConnection con = new SqlConnection(connectionString);

        con.Open();

        string query = "SELECT * FROM Books WHERE Id = @Id";

        Book? book = con.QueryFirstOrDefault<Book>(
            query,
            new { Id = id }
        );

        if (book != null)
        {
            Console.WriteLine("\nBOOK FOUND");

            Console.WriteLine($"ID: {book.Id}");
            Console.WriteLine($"Title: {book.Title}");
            Console.WriteLine($"Category: {book.Category}");
            Console.WriteLine($"Copies: {book.AvailableCopies}");
        }
        else
        {
            Console.WriteLine("Book not found!");
        }
    }

    // 3. INSERT
    static int InsertBook()
    {
        using SqlConnection con = new SqlConnection(connectionString);

        con.Open();

        string query = @"
            INSERT INTO Books (Title, Category, AvailableCopies)
            VALUES (@Title, @Category, @Copies);

            SELECT CAST(SCOPE_IDENTITY() AS INT);";

        int id = con.ExecuteScalar<int>(
            query,
            new
            {
                Title = "Computer Networks",
                Category = "Technology",
                Copies = 4
            }
        );

        Console.WriteLine($"\nBook inserted. ID: {id}");

        return id;
    }

    // 3. UPDATE
    static void UpdateBook(int id)
    {
        using SqlConnection con = new SqlConnection(connectionString);

        con.Open();

        string query = @"
            UPDATE Books
            SET AvailableCopies = @Copies
            WHERE Id = @Id";

        int rows = con.Execute(
            query,
            new
            {
                Copies = 9,
                Id = id
            }
        );

        Console.WriteLine($"\nUpdated rows: {rows}");
    }

    // 4. DELETE
    static void DeleteBook(int id)
    {
        using SqlConnection con = new SqlConnection(connectionString);

        con.Open();

        string query = "DELETE FROM Books WHERE Id = @Id";

        int rows = con.Execute(
            query,
            new { Id = id }
        );

        Console.WriteLine($"\nDeleted rows: {rows}");
    }

    // 5. ASYNCHRONOUS OPERATIONS
    static async Task AsyncOperations()
    {
        using SqlConnection con = new SqlConnection(connectionString);

        // OpenAsync
        await con.OpenAsync();

        Console.WriteLine("\nASYNC OPERATIONS");

        // QueryAsync
        string selectQuery = "SELECT * FROM Books";

        IEnumerable<Book> books =
            await con.QueryAsync<Book>(selectQuery);

        Console.WriteLine("\nALL BOOKS");

        foreach (Book book in books)
        {
            Console.WriteLine(
                $"{book.Id} | {book.Title} | " +
                $"{book.Category} | {book.AvailableCopies}"
            );
        }

        // ExecuteAsync
        string insertQuery = @"
            INSERT INTO Books (Title, Category, AvailableCopies)
            VALUES (@Title, @Category, @Copies)";

        int rows = await con.ExecuteAsync(
            insertQuery,
            new
            {
                Title = "Nature Guide",
                Category = "Science",
                Copies = 3
            }
        );

        Console.WriteLine(
            $"\nNature Guide inserted. Rows affected: {rows}"
        );
    }
}



/*
 
IEnumerable<Book> books = con.Query<Book>(query);


This statement uses Dapper, a lightweight ORM (Object-Relational Mapper) for .NET, to execute a SQL query and convert the returned database rows into C# Book objects.

IEnumerable<Book>	Collection of Book objects
con	Database connection
Query<Book>()	Dapper method that executes SELECT queries and maps rows to Book objects
query	SQL query to execute





Book? book = con.QueryFirstOrDefault<Book>(
    query,
    new { Id = id }
);
This statement uses Dapper to execute a SQL query and retrieve the first matching record, converting it into a Book object.

Let's break it down.
1. QueryFirstOrDefault<Book>()
This is a Dapper method.
- QueryFirstOrDefault() returns the first row from the query result.
- <Book> tells Dapper to convert that row into a Book object.
- If no matching row exists, it returns null (hence Book?).
2. query
This contains your SQL query.

For example:
string query = "SELECT * FROM Books WHERE Id = @Id";
Here, @Id is a parameter placeholder.
3. new { Id = id }
This creates an anonymous object containing a property named Id, whose value is stored in the variable id.

For example:
int id = 5;

new { Id = id }
This creates an object equivalent to:
{
    Id = 5
}
Dapper automatically matches this property with the SQL parameter @Id.

So the query effectively becomes:
SELECT * FROM Books WHERE Id = 5;
Dapper passes the value as a parameter rather than directly inserting it into the SQL string, helping prevent SQL injection.
4. Book? book
- Book means the variable stores a Book object.
- ? means it can also store null.
- book is the variable name.
Example
Suppose your Books table contains:
Id	Title	Category
1	C# Basics	Programming
2	Angular	Development
3	SQL	Database
If id = 2, Dapper returns:
Book
{
    Id = 2,
    Title = "Angular",
    Category = "Development"
}
If id = 10, no matching record exists, so:
book = null;
Other useful Dapper methods
Method	Purpose
Query<T>()	Returns multiple records
QueryFirst<T>()	Returns the first record; throws if no records exist
QueryFirstOrDefault<T>()	Returns first record or default (null for reference types)
QuerySingle<T>()	Expects exactly one record
QuerySingleOrDefault<T>()	Expects zero or one record
Remember: Query<T>() is generally used when retrieving multiple records, whereas QueryFirstOrDefault<T>() is useful when retrieving a single record that might not exist.

why new keyword used instead simply {Id: id}
Because new { Id = id } creates an anonymous object in C#.

You cannot simply write:
{ Id = id }
because {} alone is not valid syntax for creating an object in this context.
1. What does new { Id = id } mean?
int id = 5;

var parameters = new { Id = id };
Here:
- new creates an object.
- { Id = id } defines its property.
- Id is the property name.
- id is the variable whose value is assigned.
C# automatically creates an anonymous type similar to:
class AnonymousType
{
    public int Id { get; set; }
}
You don't need to explicitly define this class.
2. Why does Dapper use it?
Book? book = con.QueryFirstOrDefault<Book>(
    query,
    new { Id = id }
);
Dapper reads the Id property from this anonymous object and uses its value for the SQL parameter @Id.

Remember:
- new Book() → Creates an instance of the Book class.
- new { Id = id } → Creates an anonymous object with an Id property.
- { Id = id } → Not valid standalone object creation syntax in this context.









 */