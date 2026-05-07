using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SystemController : ControllerBase
{
    [HttpGet("health")]
    public IActionResult Health()
    {
        return Ok(new
        {
            durum   = "OK",
            mesaj   = "Sistem çalışıyor.",
            zaman   = DateTime.UtcNow
        });
    }

    [HttpGet("info")]
    public IActionResult Info()
    {
        return Ok(new
        {
            containerAdi   = Environment.MachineName,
            isletimSistemi = System.Runtime.InteropServices.RuntimeInformation.OSDescription,
            dotnetVersiyon = Environment.Version.ToString(),
            ortam          = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Production",
            zaman          = DateTime.UtcNow,
            hostAdi        = System.Net.Dns.GetHostName(),
            ipAdresleri    = System.Net.Dns.GetHostAddresses(System.Net.Dns.GetHostName())
                                .Select(ip => ip.ToString())
                                .ToArray()
        });
    }
}
