//using JwtDemo.Models;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using Microsoft.IdentityModel.Tokens;
//using System.IdentityModel.Tokens.Jwt;
//using System.Security.Claims;

//namespace JwtDemo.Controllers;

//[ApiController]
//[Route("api/[controller]")]
//public class AuthController : ControllerBase
//{
//    private readonly IConfiguration _configuration;
//    private readonly SymmetricSecurityKey _signingKey;

//    public AuthController(
//        IConfiguration configuration,
//        SymmetricSecurityKey signingKey)
//    {
//        _configuration = configuration;
//        _signingKey = signingKey;
//    }

//    [AllowAnonymous]
//    [HttpPost("login")]
//    public IActionResult Login(LoginRequest request)
//    {
//        // Fixed credentials for classroom demonstration only.
//        if (request.Username != "admin" ||
//            request.Password != "admin123")
//        {
//            return Unauthorized(new { message = "Invalid credentials" });
//        }

//        // 1. Identify the user.
//        var claims = new[]
//        {
//            new Claim(JwtRegisteredClaimNames.Sub, request.Username),
//            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
//        };

//        // 2. Sign the JWT using the server's key.
//        var credentials = new SigningCredentials(
//            _signingKey,
//            SecurityAlgorithms.HmacSha256
//        );

//        var token = new JwtSecurityToken(
//            issuer: _configuration["Jwt:Issuer"],
//            audience: _configuration["Jwt:Audience"],
//            claims: claims,
//            expires: DateTime.UtcNow.AddMinutes(30),
//            signingCredentials: credentials
//        );

//        // 3. Return the token to the client.
//        return Ok(new
//        {
//            token = new JwtSecurityTokenHandler().WriteToken(token)
//        });
//    }
//}



//using JwtDemo.Models;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Identity;
//using Microsoft.AspNetCore.Mvc;
//using Microsoft.IdentityModel.Tokens;
//using System.IdentityModel.Tokens.Jwt;
//using System.Security.Claims;

//namespace JwtDemo.Controllers;

//[ApiController]
//[Route("api/[controller]")]
//public class AuthController : ControllerBase
//{
//    private readonly IConfiguration _configuration;
//    private readonly SymmetricSecurityKey _signingKey;
//    private readonly UserManager<IdentityUser> _userManager;

//    public AuthController(
//        IConfiguration configuration,
//        SymmetricSecurityKey signingKey,
//        UserManager<IdentityUser> userManager)
//    {
//        _configuration = configuration;
//        _signingKey = signingKey;
//        _userManager = userManager;
//    }

//    [AllowAnonymous]
//    [HttpPost("login")]
//    public async Task<IActionResult> Login(LoginRequest request)
//    {
//        // Find the user in SQL Server
//        var user = await _userManager.FindByNameAsync(
//            request.Username
//        );

//        if (user == null)
//        {
//            return Unauthorized("Invalid credentials");
//        }

//        // Verify password against stored hash
//        bool validPassword = await _userManager.CheckPasswordAsync(
//            user, request.Password
//        );

//        if (!validPassword)
//        {
//            return Unauthorized("Invalid credentials");
//        }

//        // Generate JWT
//        var claims = new[]
//        {
//            new Claim(JwtRegisteredClaimNames.Sub, user.Id),
//            new Claim(ClaimTypes.Name, user.UserName!)
//        };

//        var credentials = new SigningCredentials(
//            _signingKey,
//            SecurityAlgorithms.HmacSha256
//        );

//        var token = new JwtSecurityToken(
//            issuer: _configuration["Jwt:Issuer"],
//            audience: _configuration["Jwt:Audience"],
//            claims: claims,
//            expires: DateTime.UtcNow.AddMinutes(30),
//            signingCredentials: credentials
//        );

//        return Ok(new
//        {
//            token = new JwtSecurityTokenHandler().WriteToken(token)
//        });
//    }
//}


// for user role clqaim
using JwtDemo.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace JwtDemo.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _configuration;
    private readonly SymmetricSecurityKey _signingKey;
    private readonly UserManager<IdentityUser> _userManager;

    public AuthController(
        IConfiguration configuration,
        SymmetricSecurityKey signingKey,
        UserManager<IdentityUser> userManager)
    {
        _configuration = configuration;
        _signingKey = signingKey;
        _userManager = userManager;
    }

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        // Find the user in SQL Server
        var user = await _userManager.FindByNameAsync(
            request.Username
        );

        if (user == null)
        {
            return Unauthorized("Invalid credentials");
        }

        // Verify password against stored hash
        bool validPassword = await _userManager.CheckPasswordAsync(
            user, request.Password
        );

        if (!validPassword)
        {
            return Unauthorized("Invalid credentials");
        }

        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id),
            new Claim(ClaimTypes.Name, user.UserName!)
        };

        // Retrieve roles from SQL Server
        var roles = await _userManager.GetRolesAsync(user);

        foreach (var role in roles)
        {
            claims.Add(new Claim(ClaimTypes.Role, role));
        }

        // Retrieve additional claims from SQL Server
        var userClaims = await _userManager.GetClaimsAsync(user);

        claims.AddRange(userClaims);

        var credentials = new SigningCredentials(
            _signingKey,
            SecurityAlgorithms.HmacSha256
        );

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(30),
            signingCredentials: credentials
        );

        return Ok(new
        {
            token = new JwtSecurityTokenHandler().WriteToken(token)
        });
    }

    [HttpGet("me")]
    [Authorize]
    public IActionResult GetCurrentUser()
    {
        return Ok(new
        {
            Username = User.Identity?.Name,
            Role = User.FindFirst(ClaimTypes.Role)?.Value,
            Department = User.FindFirst("Department")?.Value
        });
    }
}