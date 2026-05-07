using Backend.Data;
using Backend.Models;
using Backend.DTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoryController(AppDbContext db) : ControllerBase
{
    [HttpGet("list")]
    public async Task<IActionResult> List()
    {
        var categories = await db.Categories
            .OrderBy(c => c.Name)
            .ToListAsync();

        return Ok(new
        {
            total = categories.Count,
            categories
        });
    }

    [HttpPost("add")]
    public async Task<IActionResult> Add([FromBody] CreateCategoryDto dto)
    {
        var exists = await db.Categories.AnyAsync(c => c.Name == dto.Name);
        if (exists)
            return Conflict(new { message = $"Category '{dto.Name}' already exists." });

        var category = new Category { Name = dto.Name };

        db.Categories.Add(category);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(List), new { id = category.Id }, new
        {
            message = "Category added successfully.",
            category
        });
    }

    [HttpDelete("delete/{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var category = await db.Categories.FindAsync(id);

        if (category is null)
            return NotFound(new { message = $"Category with ID={id} not found." });

        var hasOrders = await db.Orders.AnyAsync(o => o.CategoryId == id);
        if (hasOrders)
            return Conflict(new { message = "Cannot delete category with existing orders." });

        db.Categories.Remove(category);
        await db.SaveChangesAsync();

        return Ok(new { message = $"Category with ID={id} deleted." });
    }
}