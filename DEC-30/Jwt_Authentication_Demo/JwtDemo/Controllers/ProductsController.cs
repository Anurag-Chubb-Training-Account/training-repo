//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;

//namespace JwtDemo.Controllers;

//[ApiController]
//[Route("api/[controller]")]
//[Authorize]
//public class ProductsController : ControllerBase
//{
//    [HttpGet]
//    public IActionResult GetProducts()
//    {
//        var products = new[]
//        {
//            new { Id = 1, Name = "Laptop", Price = 55000, Stock = 10 },
//            new { Id = 2, Name = "Mouse", Price = 800, Stock = 25 },
//            new { Id = 3, Name = "Keyboard", Price = 1500, Stock = 15 }
//        };

//        return Ok(products);
//    }
//}


// for user roles and claims
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JwtDemo.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ProductsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetProducts()
    {
        var products = new[]
        {
            new { Id = 1, Name = "Laptop", Price = 55000, Stock = 10 },
            new { Id = 2, Name = "Mouse", Price = 800, Stock = 25 },
            new { Id = 3, Name = "Keyboard", Price = 1500, Stock = 15 }
        };

        return Ok(products);
    }

    [HttpGet("stock")]
    [Authorize(Roles = "Admin")]
    public IActionResult GetStock()
    {
        return Ok("Confidential stock information");
    }

    [HttpPost("order")]
    [Authorize(Roles = "Admin,Customer")]
    public IActionResult PlaceOrder()
    {
        return Ok("Order placed successfully");
    }
}

