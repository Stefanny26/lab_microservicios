using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/payments")]
public class PaymentsController : ControllerBase
{
    private readonly PaymentsDbContext _context;

    public PaymentsController(PaymentsDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Payment>>> GetPayments()
    {
        return await _context.Payments.ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Payment>> GetPayment(int id)
    {
        var payment = await _context.Payments.FindAsync(id);
        if (payment == null)
            return NotFound();
        
        return payment;
    }

    [HttpPost]
    public async Task<ActionResult<Payment>> ProcessPayment(Payment payment)
    {
        // Simular procesamiento de pago
        var random = new Random();
        var isApproved = random.Next(100) > 10; // 90% de aprobación

        payment.Status = isApproved ? "Approved" : "Rejected";
        payment.PaidAt = isApproved ? DateTime.UtcNow : null;

        _context.Payments.Add(payment);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetPayment), new { id = payment.Id }, payment);
    }

    [HttpGet("by-order/{orderId}")]
    public async Task<ActionResult<IEnumerable<Payment>>> GetPaymentsByOrder(string orderId)
    {
        var payments = await _context.Payments
            .Where(p => p.OrderId == orderId)
            .ToListAsync();
        
        return payments;
    }

    [HttpGet("/health")]
    public IActionResult Health()
    {
        return Ok(new { status = "OK", service = "Payments" });
    }
}
