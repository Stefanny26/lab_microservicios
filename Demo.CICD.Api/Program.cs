var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAll");

// Health check endpoint
app.MapGet("/health", () => Results.Ok(new
{
    status = "healthy",
    timestamp = DateTime.UtcNow,
    service = "Demo.CICD.Api",
    version = "1.0.0"
}))
.WithName("HealthCheck");

// Ping endpoint
app.MapGet("/api/v1/ping", () => Results.Ok(new
{
    message = "pong",
    timestamp = DateTime.UtcNow,
    server = Environment.MachineName,
    environment = app.Environment.EnvironmentName
}))
.WithName("Ping");

// Version endpoint
app.MapGet("/version", () => Results.Ok(new
{
    api = "Demo.CICD.Api",
    version = "1.0.0",
    buildDate = "2026-02-04",
    dotnetVersion = Environment.Version.ToString(),
    framework = "ASP.NET Core",
    platform = Environment.OSVersion.Platform.ToString()
}))
.WithName("GetVersion");

// Root endpoint
app.MapGet("/", () => Results.Ok(new
{
    api = "Demo CI/CD API",
    status = "running",
    endpoints = new[]
    {
        "/health",
        "/api/v1/ping",
        "/version",
        "/swagger"
    }
}))
.WithName("Root");

app.Run();
