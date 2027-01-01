
using Microsoft.Data.SqlClient;

class Program
{
    static string connectionString =
        @"Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

    static void Main()
    {
        // 1. CONNECTION
        using (SqlConnection con = new SqlConnection(connectionString))
        {
            con.Open();
            Console.WriteLine("Database connected successfully!");
        }

        // 2. READ ALL BOOKS
        ReadBooks();

        // 3. FILTER BOOKS BY CATEGORY
        FilterBooks();

        // 4. INSERT BOOK
        int newBookId = InsertBook();

        // 5. UPDATE AND DELETE BOOK
        UpdateBook(newBookId);
        DeleteBook(newBookId);

        // 6. SCALAR
        GetTotalBooks();

        // 7. TRANSACTION
        BorrowBook("L003", 1, "Anil");

        Console.WriteLine("\nAttempting duplicate loan code...");
        BorrowBook("L003", 1, "Anil");

        CheckStock(1);
    }

    // 2. READ
    static void ReadBooks()
    {
        using SqlConnection con = new SqlConnection(connectionString);

        string query = "SELECT * FROM Books";

        using SqlCommand cmd = new SqlCommand(query, con);

        con.Open();

        using SqlDataReader reader = cmd.ExecuteReader();

        Console.WriteLine("\nALL BOOKS");

        while (reader.Read())
        {
            Console.WriteLine(
                $"{reader["Id"]} | {reader["Title"]} | " +
                $"{reader["Category"]} | {reader["AvailableCopies"]}"
            );
        }
    }

    // 3. FILTER
    static void FilterBooks()
    {
        Console.Write("\nEnter category: ");
        string category = Console.ReadLine() ?? "";

        using SqlConnection con = new SqlConnection(connectionString);

        string query =
            "SELECT * FROM Books WHERE Category = @Category";

        using SqlCommand cmd = new SqlCommand(query, con);

        cmd.Parameters.AddWithValue("@Category", category);

        con.Open();

        using SqlDataReader reader = cmd.ExecuteReader();

        Console.WriteLine("\nFILTERED BOOKS");

        while (reader.Read())
        {
            Console.WriteLine(
                $"{reader["Id"]} | {reader["Title"]} | " +
                $"{reader["Category"]} | {reader["AvailableCopies"]}"
            );
        }
    }

    // 4. INSERT
    static int InsertBook()
    {
        using SqlConnection con = new SqlConnection(connectionString);

        string query = @"
            INSERT INTO Books (Title, Category, AvailableCopies)
            VALUES (@Title, @Category, @Copies);

            SELECT CAST(SCOPE_IDENTITY() AS INT);";

        using SqlCommand cmd = new SqlCommand(query, con);

        cmd.Parameters.AddWithValue("@Title", "Data Structures");
        cmd.Parameters.AddWithValue("@Category", "Technology");
        cmd.Parameters.AddWithValue("@Copies", 5);

        con.Open();

        int id = (int)cmd.ExecuteScalar()!;

        Console.WriteLine($"\nBook inserted. ID: {id}");

        return id;
    }

    // 5. UPDATE
    static void UpdateBook(int id)
    {
        using SqlConnection con = new SqlConnection(connectionString);

        string query =
            "UPDATE Books SET AvailableCopies = @Copies WHERE Id = @Id";

        using SqlCommand cmd = new SqlCommand(query, con);

        cmd.Parameters.AddWithValue("@Copies", 7);
        cmd.Parameters.AddWithValue("@Id", id);

        con.Open();

        int rows = cmd.ExecuteNonQuery();

        Console.WriteLine($"\nUpdated rows: {rows}");
    }

    // 5. DELETE
    static void DeleteBook(int id)
    {
        using SqlConnection con = new SqlConnection(connectionString);

        string query = "DELETE FROM Books WHERE Id = @Id";

        using SqlCommand cmd = new SqlCommand(query, con);

        cmd.Parameters.AddWithValue("@Id", id);

        con.Open();

        int rows = cmd.ExecuteNonQuery();

        Console.WriteLine($"Deleted rows: {rows}");
    }

    // 6. SCALAR
    static void GetTotalBooks()
    {
        using SqlConnection con = new SqlConnection(connectionString);

        string query = "SELECT COUNT(*) FROM Books";

        using SqlCommand cmd = new SqlCommand(query, con);

        con.Open();

        int count = Convert.ToInt32(cmd.ExecuteScalar());

        Console.WriteLine($"\nTotal books: {count}");
    }

    // 7. TRANSACTION
    static void BorrowBook(string loanCode, int bookId, string borrower)
    {
        using SqlConnection con = new SqlConnection(connectionString);

        con.Open();

        using SqlTransaction transaction = con.BeginTransaction();

        try
        {
            // Operation 1: Reduce available copies
            string updateQuery = @"
                UPDATE Books
                SET AvailableCopies = AvailableCopies - 1
                WHERE Id = @Id AND AvailableCopies > 0";

            using SqlCommand updateCmd =
                new SqlCommand(updateQuery, con, transaction);

            updateCmd.Parameters.AddWithValue("@Id", bookId);

            int rows = updateCmd.ExecuteNonQuery();

            if (rows == 0)
            {
                throw new Exception("Book does not exist or no copies available.");
            }

            // Operation 2: Insert loan
            string insertQuery = @"
                INSERT INTO BookLoans (LoanCode, BookId, Borrower)
                VALUES (@LoanCode, @BookId, @Borrower)";

            using SqlCommand insertCmd =
                new SqlCommand(insertQuery, con, transaction);

            insertCmd.Parameters.AddWithValue("@LoanCode", loanCode);
            insertCmd.Parameters.AddWithValue("@BookId", bookId);
            insertCmd.Parameters.AddWithValue("@Borrower", borrower);

            insertCmd.ExecuteNonQuery();

            // Both operations succeed
            transaction.Commit();

            Console.WriteLine("\nBook borrowed successfully!");
        }
        catch (Exception ex)
        {
            // Undo both operations
            transaction.Rollback();

            Console.WriteLine("\nTransaction failed!");
            Console.WriteLine(ex.Message);
            Console.WriteLine("Changes rolled back.");
        }
    }

    // VERIFY STOCK
    static void CheckStock(int bookId)
    {
        using SqlConnection con = new SqlConnection(connectionString);

        string query =
            "SELECT AvailableCopies FROM Books WHERE Id = @Id";

        using SqlCommand cmd = new SqlCommand(query, con);

        cmd.Parameters.AddWithValue("@Id", bookId);

        con.Open();

        object? result = cmd.ExecuteScalar();

        Console.WriteLine(
            $"\nAvailable copies after transactions: {result}"
        );
    }
}


/*
 This code establishes a connection between your C# application and the SQL Server database using ADO.NET.

Let's understand it line by line.
Code
using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();
    Console.WriteLine("Database connected successfully!");
}


1. SqlConnection
SqlConnection con = new SqlConnection(connectionString);


- SqlConnection is a class provided by Microsoft.Data.SqlClient.
- It is used to establish a connection with SQL Server.
- con is the object representing that connection.
- connectionString contains the database connection details.
For example:
string connectionString =
    @"Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";


This tells C#:
- Server=localhost → Connect to the local SQL Server.
- Database=LibraryPracticeDB → Connect to this database.
- Trusted_Connection=True → Use Windows Authentication.
Important: Creating the SqlConnection object does not actually connect to the database. It only prepares the connection.
2. con.Open()
con.Open();


This actually establishes the connection to SQL Server.

Think of it like this:
- Creating SqlConnection = Getting a phone ready.
- Open() = Making the phone call.
If the connection details are incorrect or SQL Server is unavailable, this can throw an exception.
3. Console.WriteLine()
Console.WriteLine("Database connected successfully!");


Displays a success message in the console after the connection opens successfully.
4. Why use using?
using (SqlConnection con = new SqlConnection(connectionString))
{
    // Code
}


This is extremely important.

The using block automatically disposes of the connection when execution leaves the block.

It ensures that:
- The connection is properly closed.
- Database resources are released.
- Connections are not unnecessarily kept open.
You don't need to explicitly write:
con.Close();


because using handles cleanup automatically through Dispose().
5. What happens internally?
Create SqlConnection object

con.Open()

Establish connection with SQL Server

Execute database operations

Exit using block

Connection automatically disposed


6. Can we write it without using?
Yes.
SqlConnection con = new SqlConnection(connectionString);

try
{
    con.Open();

    Console.WriteLine("Connected successfully!");
}
finally
{
    con.Dispose();
}


But using using is cleaner and safer.

Remember these three things:
Code	Meaning
new SqlConnection()	Creates connection object
con.Open()	Opens database connection
using	Automatically disposes connection
One important point: Opening a connection does not execute any SQL query. To retrieve or modify data, you need SqlCommand and its execution methods.



using SqlConnection con = new SqlConnection(connectionString); why is this written inside readbook and also in main method?
Good question! The reason is that each method needs its own database connection to perform its operations. However, in our code, the connection inside Main() is only a separate connection test.


1. Connection inside Main()
This connection is used only to verify that your application can connect to SQL Server.

Once execution leaves the using block, the connection is disposed.


2. Connection inside ReadBooks()
Here, we create another connection because ReadBooks() needs to execute its own SQL query.

The connection inside Main() is already disposed, so ReadBooks() cannot use that connection.
3. Why not create one connection and use it everywhere?
You actually can!

For example, you could create one connection in Main() and pass it to other methods.
static void Main()
{
    using SqlConnection con = new SqlConnection(connectionString);

    con.Open();

    ReadBooks(con);
    FilterBooks(con);
}


Then:
static void ReadBooks(SqlConnection con)
{
    string query = "SELECT * FROM Books";

    using SqlCommand cmd = new SqlCommand(query, con);

    using SqlDataReader reader = cmd.ExecuteReader();

    while (reader.Read())
    {
        Console.WriteLine(reader["Title"]);
    }
}


But now you have to manage the connection's lifetime carefully. For example, a SqlDataReader must be closed before executing another query on the same connection (unless you use the appropriate multiple-active-result-set configuration).



why using is used inside read when there is no block
Because C# supports two forms of using, and both automatically dispose of resources.

You're confusing using with using (...) { }.

1. Using with a block
using (SqlConnection con = new SqlConnection(connectionString))
{
    con.Open();
    Console.WriteLine("Connected!");
}

Here, the connection is disposed when execution exits the curly braces.

2. Using without a block (using declaration)
static void ReadBooks()
{
    using SqlConnection con = new SqlConnection(connectionString);

    con.Open();

    string query = "SELECT * FROM Books";

    using SqlCommand cmd = new SqlCommand(query, con);

    using SqlDataReader reader = cmd.ExecuteReader();

    while (reader.Read())
    {
        Console.WriteLine(reader["Title"]);
    }
}

Here, using is called a using declaration.

The resources are automatically disposed when execution exits the enclosing scope (in this case, the ReadBooks() method).

3. Difference
Using statement                         Using declaration

using (...) { }                         using SqlConnection con = ...;

Requires curly braces                   No separate curly braces

Disposed at the end of using block      Disposed at the end of enclosing scope





This line creates a SqlCommand object, which is used to execute SQL queries against your database.
using SqlCommand cmd = new SqlCommand(query, con);


Let's break it down.
1. SqlCommand
SqlCommand is a class provided by Microsoft.Data.SqlClient.

It is responsible for executing SQL statements such as:
- SELECT
- INSERT
- UPDATE
- DELETE
2. new SqlCommand(query, con)
The constructor accepts two important arguments:
new SqlCommand(query, con)


Argument	Meaning
query	SQL query that you want to execute
con	Database connection on which the query will execute
For example:
string query = "SELECT * FROM Books";

using SqlCommand cmd = new SqlCommand(query, con);


Here:
- query contains the SQL statement.
- con represents the connection to LibraryPracticeDB.
- cmd is the object that holds the SQL command.
Important: Creating the SqlCommand object does not execute the query.
3. How do we execute the query?
We use different execution methods depending on what the query does.

For example:

SELECT – Retrieve records
using SqlDataReader reader = cmd.ExecuteReader();


INSERT, UPDATE, DELETE – Modify records
int rows = cmd.ExecuteNonQuery();


COUNT, SUM – Retrieve a single value
int count = Convert.ToInt32(cmd.ExecuteScalar());


4. Why is using used again?
using SqlCommand cmd = new SqlCommand(query, con);


Because SqlCommand also implements IDisposable.

The using declaration automatically disposes of the command when the enclosing scope ends.

Remember the difference:
- SqlConnection → Where do I connect?
- SqlCommand → What SQL query should I execute?
- ExecuteReader() → How do I retrieve multiple rows?
- SqlDataReader → How do I read those rows?





This code retrieves all the records returned by your SQL SELECT query and displays them in the console.

Let's understand it line by line.
1. ExecuteReader()
using SqlDataReader reader = cmd.ExecuteReader();


Here, ExecuteReader() executes the SQL query stored inside cmd.

For example, if:
string query = "SELECT * FROM Books";


SQL Server executes the query and returns all the matching rows.

ExecuteReader() returns an object of type SqlDataReader.

We store that object in the variable reader.

What is SqlDataReader?

SqlDataReader is used to read the records returned by a SQL query, one row at a time.
2. Display heading
Console.WriteLine("\nALL BOOKS");


Displays:
ALL BOOKS


\n adds a new line before the heading.
3. reader.Read()
while (reader.Read())


This is the most important part.

Read() moves the reader to the next row in the result.
- Returns true if a row exists.
- Returns false when there are no more rows.
Suppose your Books table contains:
Id	Title	Category	AvailableCopies
1	The Secret Garden	Fiction	5
2	Treasure Island	Fiction	3
3	Introduction to C#	Technology	8
The reader works like this:
How reader.Read() works
1. First reader.Read()
   true
   Moves to row 1: The Secret Garden
2. Second reader.Read()
   true
   Moves to row 2: Treasure Island
3. Third reader.Read()
   true
   Moves to row 3: Introduction to C#
4. Fourth reader.Read()
   false
   No more rows. The while loop terminates.

4. Accessing column values
Console.WriteLine(
    $"{reader["Id"]} | {reader["Title"]} | " +
    $"{reader["Category"]} | {reader["AvailableCopies"]}"
);


Here we use reader["ColumnName"] to access the value of a particular column in the current row.

For example:
reader["Id"]
reader["Title"]
reader["Category"]
reader["AvailableCopies"]


These retrieve the corresponding column values from the current row.

The $ before the string indicates string interpolation. It allows us to insert variable values directly inside {}.

The + joins the two strings together.


6. Important methods to remember
Method	Purpose
ExecuteReader()	Executes query and returns a data reader
reader.Read()	Moves to the next row
"reader[""Id""]"	Retrieves a column value
reader.Close()	Closes the reader
reader.Dispose()	Releases reader resources
Since we used using, the reader is automatically disposed when the enclosing scope ends.








This line is used to pass a value from C# to a SQL query using a parameter.
cmd.Parameters.AddWithValue("@Category", category);
Let's understand it step by step.
1. Why do we need this?
Suppose you want to display books belonging to a particular category.

You write this SQL query:
string query = "SELECT * FROM Books WHERE Category = @Category";
Notice @Category.

It is a SQL parameter placeholder. It tells SQL Server that a value will be supplied for the category.

But where will that value come from?

From the user through C#.
Console.Write("Enter category: ");

string category = Console.ReadLine() ?? "";
Suppose the user enters:
Technology
Now we need to pass Technology to SQL Server.

That's where AddWithValue() comes in.
2. Understanding AddWithValue()
cmd.Parameters.AddWithValue("@Category", category);
It has two arguments:
Argument	Meaning
"""@Category"""	Parameter name in the SQL query
category	Actual value supplied from C#
So internally, the parameter gets:
@Category = Technology
SQL Server effectively executes:
SELECT * FROM Books
WHERE Category = 'Technology';
You don't manually concatenate the user input into the query.
3. Complete example
static void FilterBooks()
{
    Console.Write("Enter category: ");

    string category = Console.ReadLine() ?? "";

    using SqlConnection con = new SqlConnection(connectionString);

    string query =
        "SELECT * FROM Books WHERE Category = @Category";

    using SqlCommand cmd = new SqlCommand(query, con);

    cmd.Parameters.AddWithValue("@Category", category);

    con.Open();

    using SqlDataReader reader = cmd.ExecuteReader();

    while (reader.Read())
    {
        Console.WriteLine(
            $"{reader["Id"]} | {reader["Title"]} | {reader["Category"]}"
        );
    }
}
If the user enters Technology, the output will be:
3 | Introduction to C# | Technology
4 | SQL Fundamentals | Technology
4. Why not directly concatenate the value?
You might think we can write:
string query =
    "SELECT * FROM Books WHERE Category = '" + category + "'";
This is not recommended because directly inserting user input into SQL queries can cause SQL Injection vulnerabilities.

Parameterized queries:
- Separate SQL code from user input.
- Help prevent SQL Injection.
- Handle values safely.
- Avoid manual quoting and escaping.
5. Understand the complete flow
User enters a category

Technology
C# variable

category = "Technology"
AddWithValue()

@Category = Technology
SQL Server executes the query

Returns matching books.
One important distinction to remember:
- cmd.Parameters → Collection containing SQL parameters.
- AddWithValue() → Adds a parameter and its value to that collection.
- @Category → Placeholder used in the SQL query.
- category → C# variable containing the actual user input.
Note: In production code, explicitly specifying the SQL parameter type and size using Add() is often preferable to AddWithValue(), because it gives you better control over SQL data types.

command.Parameters.Add("@Name", SqlDbType.NVarChar, 100).Value = "Monitor";
what is the difference between AddWithValue and this type
Both methods are used to add SQL parameters to a SqlCommand. The main difference is how the SQL data type and size are specified.
1. AddWithValue()
cmd.Parameters.AddWithValue("@Name", "Monitor");
Here, you provide two things:
- @Name → Parameter name.
- "Monitor" → Parameter value.
C# automatically infers the SQL data type and size based on the supplied value.

For example, it may infer NVarChar for a string.

Limitation: Automatic type inference may sometimes result in inefficient SQL queries or type mismatches.
2. Add() with SqlDbType
command.Parameters.Add("@Name", SqlDbType.NVarChar, 100).Value = "Monitor";
Here, you explicitly specify three things:
Argument	Meaning
"""@Name"""	Parameter name
SqlDbType.NVarChar	SQL data type
100	Maximum parameter size
Then:
.Value = "Monitor";
Assigns the actual value to the parameter.

Here, you're explicitly telling SQL Server that @Name is an NVARCHAR parameter with a size of 100.
3. Side-by-side comparison

Feature	            AddWithValue()	                Add()
Parameter name	    Yes	                            Yes
Parameter value	    Directly supplied	            Assigned using .Value
Data type	        Automatically inferred	        Explicitly specified
Size	            Automatically inferred	        Explicitly specified
Control	            Less	                        More


Recommended	Convenient for simple cases	Better for production code
4. Example with your Books table
Suppose you want to insert a book.

Using AddWithValue():
string query = "INSERT INTO Books (Title) VALUES (@Title)";

using SqlCommand cmd = new SqlCommand(query, con);

cmd.Parameters.AddWithValue("@Title", "Data Structures");
Using Add():
string query = "INSERT INTO Books (Title) VALUES (@Title)";

using SqlCommand cmd = new SqlCommand(query, con);

cmd.Parameters.Add("@Title", SqlDbType.NVarChar, 100).Value = "Data Structures";
Both execute the same SQL operation.

However, the second approach explicitly matches your database column definition:
Title NVARCHAR(100) NOT NULL


5. What should you use?
Recommended
 Prefer Add() with an explicit SQL data type and size, especially in production applications.

For your exercise, learn both because you may encounter both approaches in existing projects.

Remember this simple distinction:
- AddWithValue() → C# decides the parameter type based on the value.
- Add() → You decide the parameter type and size.






This line:
SELECT CAST(SCOPE_IDENTITY() AS INT);


is used to retrieve the ID of the newly inserted book and convert it into an integer.

Let's break it down.
1. What is SCOPE_IDENTITY()?
Remember your Books table:
CREATE TABLE Books
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Title NVARCHAR(100),
    Category NVARCHAR(50),
    AvailableCopies INT
);


Notice:
Id INT PRIMARY KEY IDENTITY(1,1)


This means SQL Server automatically generates an ID whenever you insert a new book.

For example:
Id	Title
1	The Secret Garden
2	Treasure Island
3	Introduction to C#
You don't need to manually provide the ID.

Now suppose you execute:
INSERT INTO Books (Title, Category, AvailableCopies)
VALUES ('Data Structures', 'Technology', 5);


SQL Server inserts the book and automatically generates its ID.

Suppose the generated ID is 7.

How do we retrieve that ID?

That's what SCOPE_IDENTITY() does.
SELECT SCOPE_IDENTITY();


It returns the last identity value generated in the current scope.

In our example, it returns 7.
2. What does CAST() do?
CAST(SCOPE_IDENTITY() AS INT)


CAST() converts a value from one data type to another.

SCOPE_IDENTITY() returns a numeric(38,0) value.

But our C# variable expects an integer.

So we convert it:
CAST(SCOPE_IDENTITY() AS INT)


Now it returns 7 as an INT.





Let's break this line into three parts:
int id = (int)cmd.ExecuteScalar()!;


1. What does ExecuteScalar() return?
ExecuteScalar() executes the SQL command and returns the first column of the first row of the result set.

For example:
SELECT COUNT(*) FROM Books;


Suppose there are 6 books.
object result = cmd.ExecuteScalar();


result contains 6.

Another example from your exercise:
SELECT CAST(SCOPE_IDENTITY() AS INT);


Suppose SQL Server generated ID 7.

ExecuteScalar() returns 7.

Important: ExecuteScalar() returns an object, not directly an int.
2. Why do we typecast it to int?
Consider:
object result = cmd.ExecuteScalar()!;


The result is stored as an object.

But we want to store it inside:
int id;


C# doesn't automatically allow assigning an object to an int.

Therefore, we explicitly convert it:
int id = (int)result;


Here, (int) is called explicit typecasting.
3. What does ! mean?
Look at:
cmd.ExecuteScalar()!


The ! is called the null-forgiving operator.

It tells the compiler:

"Assume this expression is not null."

It suppresses a nullable warning. It does not actually check for null or prevent a null value.
4. Putting everything together
int id = (int)cmd.ExecuteScalar()!;


Part	Meaning
cmd	SQL command object
ExecuteScalar()	Executes query and returns first column of first row
!	Tells compiler to assume result isn't null
(int)	Converts returned object to integer
id	Stores the generated ID
5. Another way to write it
You can also use Convert.ToInt32():
int id = Convert.ToInt32(cmd.ExecuteScalar());


This converts the returned value to an integer without requiring an explicit cast.

For Dapper, you can write:
int id = con.ExecuteScalar<int>(query, parameters);


Here, Dapper provides a generic method that returns an integer directly.






ExecuteNonQuery() returns an integer representing the number of rows affected by the SQL command.
int rows = cmd.ExecuteNonQuery();


Let's understand with examples.
1. INSERT example
string query = @"
    INSERT INTO Books (Title, Category, AvailableCopies)
    VALUES ('Data Structures', 'Technology', 5)";

using SqlCommand cmd = new SqlCommand(query, con);

int rows = cmd.ExecuteNonQuery();

Console.WriteLine(rows);


Output:
1


Why? Because one row was inserted.
2. UPDATE example
string query = @"
    UPDATE Books
    SET AvailableCopies = 7
    WHERE Id = 1";

using SqlCommand cmd = new SqlCommand(query, con);

int rows = cmd.ExecuteNonQuery();

Console.WriteLine(rows);


Output:
1


Why? Because one book record was updated.

If three books matched the WHERE condition, it would return 3.
3. DELETE example
string query = "DELETE FROM Books WHERE Id = 1";

using SqlCommand cmd = new SqlCommand(query, con);

int rows = cmd.ExecuteNonQuery();

Console.WriteLine(rows);


Output:
1


Why? Because one record was deleted.
4. What if no rows are affected?
Suppose:
DELETE FROM Books WHERE Id = 100;


If no book has ID 100, ExecuteNonQuery() returns:
0


5. Difference between the three execution methods
Method	What it returns	Used for
ExecuteReader()	SqlDataReader	Retrieving multiple rows
ExecuteScalar()	object	Retrieving a single value
ExecuteNonQuery()	int	INSERT, UPDATE, DELETE






transaction.Commit() and transaction.Rollback() affect only the DML queries executed within that particular transaction, not the queries executed before the transaction started.

 */



