using ConsoleApp1;

public class Prog
{
    public static void Main() {
        //Employee emp = new Employee();
        ////emp.ID = 1;
        //emp.Name = "Rohit";
        //emp.Department = "IT";
        //emp.Salary = 50000;
        //emp.DisplayDetails();


        //Calculator calc = new Calculator();
        //int sum = calc.Add(10, 5);
        //int difference = calc.Subtract(10, 5);
        //int product = calc.Multiply(10, 5);
        //int quotient = calc.Divide(10, 4);

        //Console.WriteLine($"Sum: {sum}");
        //Console.WriteLine($"Difference: {difference}");
        //Console.WriteLine($"Product: {product}");
        //Console.WriteLine($"Quotient: {quotient}");


        //exercise 1:
        //Student s1 = new Student();

        //s1.StudentID = 101;
        //s1.Name = "Rohit";
        //s1.Marks1 = 85;
        //s1.Marks2 = 90;
        //s1.Marks3 = 95;

        //Student s2 = new Student();

        //s2.StudentID = 102;
        //s2.Name = "Rahul";
        //s2.Marks1 = 80;
        //s2.Marks2 = 75;
        //s2.Marks3 = 90;

        //// Display details
        //s1.DisplayDetails();
        //s2.DisplayDetails();


        //exercise 2:
        //Rectangle rect1 = new Rectangle();
        //rect1.Length = 10;
        //rect1.Width = 5;

        //Rectangle rect2 = new Rectangle();
        //rect2.Length = 7;
        //rect2.Width = 3;

        //rect1.DisplayDetails();
        //rect2.DisplayDetails();

        //exercise 3:
        //Vehicle v1 = new Vehicle(20, 1, "Model1", "Brand1");
        //v1.DisplayDetails();
        //v1.Accelerate(15);
        //v1.DisplayDetails();

        //Vehicle v2 = new Vehicle(30, 2, "Model2", "Brand2");

        //v2.DisplayDetails();
        //v2.Brake(10);
        //v2.DisplayDetails();


        //exercise 4:
        //Book b1 = new Book();
        //b1.BookId = 1;
        //b1.Title = "Book 1";
        //b1.Author = "Author 1";
        //b1.IsAvailable = true;

        //Book b2 = new Book();
        //b2.BookId = 2;
        //b2.Title = "Book 2";
        //b2.Author = "Author 2";
        //b2.IsAvailable = true;

        //Book b3 = new Book();
        //b3.BookId = 3;
        //b3.Title = "Book 3";
        //b3.Author = "Author 3";
        //b3.IsAvailable = false;

        //b1.DisplayDetails();
        //b1.BorrowBook();
        //b1.DisplayDetails();

        //b2.DisplayDetails();

        //b3.DisplayDetails();
        //b3.ReturnBook();
        //b3.DisplayDetails();


        // exercise 5:
        HotelRoom h1 = new HotelRoom();
        h1.RoomNumber = 101;
        h1.RoomType = "Deluxe";
        h1.PricePerNight = 200;
        h1.IsOccupied = false;

        h1.CheckIn();
        h1.CalculateBill(3);
        h1.CheckOut();

        h1.DisplayDetails();

        HotelRoom h2 = new HotelRoom();
        h2.RoomNumber = 102;
        h2.RoomType = "Standard";
        h2.PricePerNight = 150;
        h2.IsOccupied = true;

        h2.DisplayDetails();


    }
}