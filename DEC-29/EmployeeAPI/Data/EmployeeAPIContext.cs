using Microsoft.EntityFrameworkCore;

public class EmployeeAPIContext(DbContextOptions<EmployeeAPIContext> options) : DbContext(options)
{
    public DbSet<EmployeeAPI.Models.Employee> Employee { get; set; } = default!;
}
