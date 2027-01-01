using Microsoft.AspNetCore.Mvc;
using WebApplication1.Controllers;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller // StudentController is a class but it is called a controller because it inherits from base class Controller
    {
        public IActionResult Index() // this is an action because the return type is IActionResult
        {
            //1.
            //ViewData["Name"] = "Rahul";
            //ViewData["Age"] = 22;
            //ViewData["Course"] = "Computer Science";
            //ViewData["Marks"] = 85;

            //2.
            //List<string> students = new List<string>
            //{
            //    "Rahul",
            //    "Priya",
            //    "Amit",
            //    "Sneha"
            //};

            //ViewData["Students"] = students;


            //3.
            //ViewBag.Name = "Rahul"; // dyanmic type
            //ViewBag.Age = 22;
            //ViewBag.Course = "Computer Science";
            //ViewBag.Marks = 85;


            //4.
            // List<string> students = new List<string>
            // {
            //     "Rahul",
            //     "Priya",
            //     "Amit",
            //     "Sneha"
            // };

            // ViewBag.Students = students;
            // return View();

            //5.
            ViewData["Name"] = "Rahul";
            ViewBag.Course = "C#";
            TempData["Message"] = "Student registered successfully";

            return RedirectToAction("Details");
        }

        public IActionResult Details()
        {
            return View();
        }

        //public IActionResult FirstName() // this is an action because the return type is IActionResult
        //{
        //    return View();
        //}

        //public IActionResult LastName() // this is an action because the return type is IActionResult
        //{
        //    return View();
        //}

        //public string Index()
        //{
        //    return "This is the Index Page";
        //}

        //public string FirstName()
        //{
        //    return "Ronit";
        //}

        //public string LastName()
        //{
        //    return "Sharma";
        //}
    }
}

//does it not follow case senisitvity like when i search for localhost:5021 / student then how it find StudentController?
//Yes, ASP.NET Core MVC routing is generally case-insensitive.

//In your example:

//Controller name: StudentController

//Action method: Index()

//ASP.NET Core MVC follows a naming convention:

//It removes the Controller suffix from StudentController.

//The controller name becomes Student.

//It matches the URL /student with the StudentController.

//Since no action is specified in the URL, it uses the default action Index() (if configured as the default).

// if we right click inside a method and click add view it creates the corresponding cshtml file called razor
