using Backend.Data;
using Backend.Models;
using Backend.DTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrderController(AppDbContext db) : ControllerBase
{
    [HttpGet("list")]
    public async Task<IActionResult> List()
    {
        var orders = await db.Orders
            .Include(o => o.Category)
            .Include(o => o.Table)
            .OrderByDescending(o => o.DateTime)
            .ToListAsync();


        var totalPrice = orders.Sum(o => o.Price);

        return Ok(new
        {
            total = orders.Count,
            totalPrice = totalPrice,
            orders
        });
    }

    [HttpPost("add")]
    public async Task<IActionResult> Add([FromBody] CreateOrderDto dto)
    {
        var order = new Order
        {
            Title = dto.Title,
            Description = dto.Description,
            Price = dto.Price,
            CategoryId = dto.CategoryId,
            TableId = dto.TableId,
            DateTime = dto.DateTime?.ToUniversalTime() ?? System.DateTime.UtcNow
        };

        db.Orders.Add(order);
        await db.SaveChangesAsync();

        await db.Entry(order).Reference(o => o.Category).LoadAsync();
        await db.Entry(order).Reference(o => o.Table).LoadAsync();

        return CreatedAtAction(nameof(List), new { id = order.Id }, new
        {
            message = "Order added successfully.",
            order
        });
    }
    [HttpDelete("delete/{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var order = await db.Orders.FindAsync(id);

        if (order is null)
            return NotFound(new { message = $"Order with ID={id} not found." });

        db.Orders.Remove(order);
        await db.SaveChangesAsync();

        return Ok(new { message = $"Order with ID={id} deleted." });
    }
}