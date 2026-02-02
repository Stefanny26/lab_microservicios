using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/stock")]
public class StockController : ControllerBase
{
    private readonly InventoryDbContext _context;

    public StockController(InventoryDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<StockItem>>> GetStock()
    {
        return await _context.StockItems.ToListAsync();
    }

    [HttpGet("{productSku}")]
    public async Task<ActionResult<StockItem>> GetStockBySku(string productSku)
    {
        var stock = await _context.StockItems
            .FirstOrDefaultAsync(s => s.ProductSku == productSku);
        
        if (stock == null)
            return NotFound();
        
        return stock;
    }

    [HttpPost]
    public async Task<ActionResult<StockItem>> CreateStock(StockItem stockItem)
    {
        _context.StockItems.Add(stockItem);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetStockBySku), 
            new { productSku = stockItem.ProductSku }, stockItem);
    }

    [HttpPut("{productSku}")]
    public async Task<IActionResult> UpdateStock(string productSku, [FromBody] int quantity)
    {
        var stock = await _context.StockItems
            .FirstOrDefaultAsync(s => s.ProductSku == productSku);
        
        if (stock == null)
            return NotFound();

        stock.Quantity = quantity;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpPost("{productSku}/increase")]
    public async Task<IActionResult> IncreaseStock(string productSku, [FromQuery] int amount)
    {
        var stock = await _context.StockItems
            .FirstOrDefaultAsync(s => s.ProductSku == productSku);
        
        if (stock == null)
            return NotFound();

        stock.Quantity += amount;
        await _context.SaveChangesAsync();

        return Ok(stock);
    }

    [HttpPost("{productSku}/decrease")]
    public async Task<IActionResult> DecreaseStock(string productSku, [FromQuery] int amount)
    {
        var stock = await _context.StockItems
            .FirstOrDefaultAsync(s => s.ProductSku == productSku);
        
        if (stock == null)
            return NotFound();

        if (stock.Quantity < amount)
            return BadRequest(new { error = "Insufficient stock" });

        stock.Quantity -= amount;
        await _context.SaveChangesAsync();

        return Ok(stock);
    }

    [HttpGet("/health")]
    public IActionResult Health()
    {
        return Ok(new { status = "OK", service = "Inventory" });
    }
}
