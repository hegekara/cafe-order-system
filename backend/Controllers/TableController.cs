using Backend.Data;
using Backend.Models;
using Backend.DTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TableController(AppDbContext db) : ControllerBase
{
    [HttpGet("list")]
    public async Task<IActionResult> List()
    {
        var tables = await db.Tables
            .OrderBy(t => t.Name)
            .ToListAsync();

        return Ok(new
        {
            total = tables.Count,
            tables
        });
    }

    [HttpPost("add")]
    public async Task<IActionResult> Add([FromBody] CreateTableDto dto)
    {
        var exists = await db.Tables.AnyAsync(t => t.Name == dto.Name);
        if (exists)
            return Conflict(new { message = $"Table '{dto.Name}' already exists." });

        var table = new Table { Name = dto.Name };

        db.Tables.Add(table);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(List), new { id = table.Id }, new
        {
            message = "Table added successfully.",
            table
        });
    }

    [HttpDelete("delete/{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var table = await db.Tables.FindAsync(id);

        if (table is null)
            return NotFound(new { message = $"Table with ID={id} not found." });

        db.Tables.Remove(table);
        await db.SaveChangesAsync();

        return Ok(new { message = $"Table with ID={id} deleted." });
    }
}