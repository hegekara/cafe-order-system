namespace Backend.DTO;

public class CreateOrderDto
{
    public required string Title { get; set; }
    public string? Description { get; set; }
    public required int CategoryId { get; set; }
    public decimal Price { get; set; }
    public int? TableId { get; set; }
    public DateTime? DateTime { get; set; }
}