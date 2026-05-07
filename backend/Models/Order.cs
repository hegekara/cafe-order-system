namespace Backend.Models;

public class Order
{
    public int Id { get; set; }

    public required string Title { get; set; }
    public decimal Price { get; set; }

    public string? Description { get; set; }

    public int CategoryId { get; set; }
    public Category? Category { get; set; }

    public int? TableId { get; set; }
    public Table? Table { get; set; }

    public DateTime DateTime { get; set; } = System.DateTime.UtcNow;
}