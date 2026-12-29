using Microsoft.EntityFrameworkCore;
var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("EmployeeAPIContext") ?? throw new InvalidOperationException("Connection string 'EmployeeAPIContext' not found.");

builder.Services.AddDbContext<EmployeeAPIContext>(options => options.UseSqlServer(connectionString));

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}


app.UseCors("AllowAngular");

app.UseAuthorization();

app.MapControllers();

app.Run();



/*
 This is your Program.cs file in the ASP.NET Core Web API project.

It is one of the most important files in your backend because it configures the application, registers services, connects your database, enables CORS and defines the HTTP request pipeline.

Let's understand it line by line.
1. Import Entity Framework Core
using Microsoft.EntityFrameworkCore;
This imports Entity Framework Core functionality.

You need it because you are using:
options.UseSqlServer(connectionString)
UseSqlServer() tells Entity Framework Core that you want to communicate with a Microsoft SQL Server database.

Without the required EF Core SQL Server package, this method won't be available.
2. Create the application builder
var builder = WebApplication.CreateBuilder(args);
This creates the application builder.

Think of builder as the object through which you configure your application before starting it.

You use it to:
- Register services.
- Configure database connections.
- Add controllers.
- Configure CORS.
- Configure other application dependencies.
At this stage, the application is being configured, not yet running.
3. Retrieve the connection string
var connectionString =
    builder.Configuration.GetConnectionString("EmployeeAPIContext")
    ?? throw new InvalidOperationException(
        "Connection string 'EmployeeAPIContext' not found.");
Let's break this down.
What is a connection string?
A connection string contains the information required to connect your application to a database.

For example, it can contain:
- Database server name.
- Database name.
- Authentication details.
- Other connection settings.
Usually, it is stored in appsettings.json.

Example:
{
  "ConnectionStrings": {
    "EmployeeAPIContext": "Server=YOUR_SERVER;Database=EmployeeDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
What does GetConnectionString() do?
builder.Configuration.GetConnectionString("EmployeeAPIContext")
It searches the configuration for a connection string named EmployeeAPIContext.
What does ?? mean?
This is the null-coalescing operator.
connectionString ?? throw new InvalidOperationException(...)
It means:
- If the connection string exists, use it.
- If it is null, throw an exception.
In simple words, your application refuses to continue with a missing connection string.
4. Register the DbContext
builder.Services.AddDbContext<EmployeeAPIContext>(
    options => options.UseSqlServer(connectionString)
);
Very important
This is where you register your database context with ASP.NET Core's Dependency Injection (DI) container.

Let's understand the parts.
A. What is EmployeeAPIContext?
This is your DbContext class.

For example:
public class EmployeeAPIContext : DbContext
{
    public EmployeeAPIContext(DbContextOptions<EmployeeAPIContext> options)
        : base(options)
    {
    }

    public DbSet<Employee> Employee { get; set; }
}
It acts as the bridge between your C# application and the SQL Server database.
B. What does AddDbContext() do?
It registers EmployeeAPIContext as a service.

This allows other classes, such as your EmployeesController, to receive it through dependency injection.

Remember your controller:
private readonly EmployeeAPIContext _context;

public EmployeesController(EmployeeAPIContext context)
{
    _context = context;
}
Where does ASP.NET Core get EmployeeAPIContext from?

From the DI container, because you registered it using AddDbContext().
C. What does UseSqlServer() do?
options.UseSqlServer(connectionString)
It configures Entity Framework Core to use SQL Server as its database provider.

So the complete meaning is:
Register EmployeeAPIContext in the DI container and configure it to connect to SQL Server using the specified connection string.

5. Register controllers
builder.Services.AddControllers();
This tells ASP.NET Core that your application uses controllers to handle HTTP requests.

For example, you created:
public class EmployeesController : ControllerBase
And inside it:
[HttpGet]
public async Task<ActionResult<IEnumerable<Employee>>> GetEmployee()
AddControllers() registers the services needed for controller-based APIs.

It does not itself create or execute your controller. It registers the necessary infrastructure.
6. Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
This is the configuration that allows your Angular frontend to communicate with your ASP.NET Core backend through the browser.
First, understand the problem
Suppose:
Application	URL
Angular	http://localhost:4200
ASP.NET Core	https://localhost:7001
These are different origins.

The browser applies its same-origin security policy.

Therefore, the backend must explicitly allow the Angular origin through CORS.
Understand each method
A. AddCors()

Registers CORS services in your application.

B. AddPolicy()
options.AddPolicy("AllowAngular", policy =>
Creates a CORS policy named AllowAngular.

C. WithOrigins()
policy.WithOrigins("http://localhost:4200")
Whitelists your Angular application.

Only the specified origin is allowed by this policy.

D. AllowAnyHeader()
.AllowAnyHeader()
Allows different HTTP request headers, such as:
- Content-Type
- Authorization
- Accept
E. AllowAnyMethod()
.AllowAnyMethod();
Allows different HTTP methods:
- GET
- POST
- PUT
- PATCH
- DELETE
Important: CORS does not authenticate users or authorize database operations. It controls which browser origins are permitted to make cross-origin requests.
7. Register OpenAPI
builder.Services.AddOpenApi();
This registers OpenAPI document generation services.

What is OpenAPI?

OpenAPI describes your API endpoints, their HTTP methods, request parameters and response formats.

For example, it can describe:
GET     /api/Employees
GET     /api/Employees/{id}
POST    /api/Employees
PUT     /api/Employees/{id}
DELETE  /api/Employees/{id}
This helps tools understand and document your API.

Note: OpenAPI generates API documentation; it is not itself the Swagger UI interface.
8. Build the application
var app = builder.Build();
Remember this line:

Earlier, you were using builder to configure the application.

Now:
- builder contains the application configuration.
- builder.Build() creates the actual application.
- app represents the configured web application.
Think of it as preparing the application and then building it.
9. Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
What is Development?
ASP.NET Core supports different environments, such as:
- Development
- Staging
- Production
This condition checks whether the application is running in the Development environment.

If it is, OpenAPI documentation is made available.

For example, you can access the generated OpenAPI JSON document at:
https://localhost:7001/openapi/v1.json
The actual port depends on your application.

Why only in Development?

Because you may want to expose API documentation during development without exposing it in production.
10. Enable authorization middleware
app.UseAuthorization();
This adds authorization middleware to the HTTP request pipeline.

What is authorization?

Authorization determines whether a user has permission to access a particular resource.

For example:
- Admin can delete employees.
- Normal users can only view employees.
Important distinction:
Authentication	Authorization
Who are you?	What are you allowed to do?
Verifies identity	Checks permissions
Login, token validation	Roles and policies
Currently, you have added authorization middleware, but you haven't necessarily implemented authentication or role-based authorization.
11. Enable HTTPS redirection
app.UseHttpsRedirection();
This redirects HTTP requests to HTTPS when HTTPS is configured.

For example:
http://localhost:5000/api/Employees
May redirect to:
https://localhost:7001/api/Employees
HTTPS encrypts communication between the client and server.
12. Activate CORS
app.UseCors("AllowAngular");
Remember that earlier you wrote:
builder.Services.AddCors(...)
There is an important difference:
Code	Purpose
AddCors()	Registers and configures the CORS policy
UseCors()	Activates the CORS middleware using that policy
Think of it this way:
- AddCors() prepares the rules.
- UseCors() applies the rules to incoming requests.
Without applying the policy in the pipeline, merely registering it is not enough.
13. Map controllers
app.MapControllers();
This connects your controller classes to the application's routing system.

For example, you have:
[Route("api/[controller]")]
[ApiController]
public class EmployeesController : ControllerBase
And:
[HttpGet]
public async Task<ActionResult<IEnumerable<Employee>>> GetEmployee()
MapControllers() makes the controller's attribute-defined routes available to incoming HTTP requests.

Without it, your controller endpoints won't be mapped.
14. Run the application
app.Run();
This starts the web application and begins listening for incoming HTTP requests.

Your API is now running.
Complete Program.cs execution flow
Here is how the entire file works:
1. Create builder
   
   WebApplication.CreateBuilder(args)
   
   Prepare application configuration.
2. Register services
   
   AddDbContext(), AddControllers(), AddCors(), AddOpenApi()
   
   Configure database, controllers, CORS and API documentation.
3. Build application
   
   builder.Build()
   
   Create the web application.
4. Configure middleware
   
   UseHttpsRedirection(), UseCors(), UseAuthorization()
   
   Configure how incoming requests are processed.
5. Map endpoints
   
   MapControllers()
   
   Connect API routes to controller actions.
6. Start application
   
   app.Run()
   
   Start accepting requests.
One improvement to your current Program.cs
I recommend arranging the middleware in this order:
app.UseHttpsRedirection();

app.UseCors("AllowAngular");

app.UseAuthorization();

app.MapControllers();

app.Run();
This gives the appropriate ordering for HTTPS redirection, CORS and authorization in your application.
How everything connects in your project
Angular Frontend

EmployeeService → HttpClient
HTTP Request
Program.cs

CORS → Authorization → Routing
EmployeesController

GET / POST / PUT / DELETE
EmployeeAPIContext

Entity Framework Core
SQL Server Database
The most important thing to remember:
- Program.cs configures and starts your backend.
- DbContext communicates with your database.
- Controller handles incoming API requests.
- Model defines the structure of your data.
- Angular Service communicates with your API.
These five concepts form the foundation of your Angular + ASP.NET Core application.
what happens if we dont write builder.services.addopenai
I think you mean:
builder.Services.AddOpenApi();
Not AddOpenAI().

If you don't write builder.Services.AddOpenApi(), your Employee API will still work normally. However, automatic OpenAPI documentation generation will not be configured through that service.
What changes?
With AddOpenApi()	Without AddOpenApi()
OpenAPI document generation is registered.	OpenAPI document generation isn't registered.
You can generate API documentation.	That documentation won't be generated by this setup.
Useful for API documentation and testing tools.	CRUD endpoints can still work.
What about this code?
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
This maps the OpenAPI document endpoint.

If you remove AddOpenApi() but keep MapOpenApi(), the application may throw an exception because the required OpenAPI services haven't been registered.
Do we need it for Angular integration?
No!

Angular communicates with your backend through HTTP requests. It doesn't require OpenAPI.

For example:
this.http.get('https://localhost:7001/api/Employees');
This works independently of OpenAPI documentation.

Remember:
- AddOpenApi() → Registers API documentation generation.
- MapOpenApi() → Exposes the generated OpenAPI document.
- AddControllers() → Registers controller infrastructure.
- MapControllers() → Maps your API endpoints.
For your current project, I recommend keeping AddOpenApi() because it is useful for documenting and inspecting your API.
postman wont work if no openapi ?
No! Postman works perfectly fine even if you remove AddOpenApi() and MapOpenApi().

They are independent.
Why?
Postman sends HTTP requests directly to your API endpoints. It doesn't require OpenAPI documentation.

For example, you can open Postman and send:
Method	URL	Purpose
GET	/api/Employees	Get all employees
GET	/api/Employees/1	Get employee by ID
POST	/api/Employees	Add employee
PUT	/api/Employees/1	Update employee
DELETE	/api/Employees/1	Delete employee
Understand the difference
Postman
Works without OpenAPI
Sends HTTP requests and displays API responses.
OpenAPI
Optional documentation
Describes your API endpoints, parameters and responses.
Example
Suppose you remove:
builder.Services.AddOpenApi();
And:
app.MapOpenApi();
Your controller still works:
[HttpGet]
public async Task<ActionResult<IEnumerable<Employee>>> GetEmployee()
{
    return await _context.Employee.ToListAsync();
}
You can still send a GET request from Postman and receive employee data.

Remember this:

Postman tests your API. OpenAPI documents your API. They serve different purposes.
 */
