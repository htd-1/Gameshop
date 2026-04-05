using GameStore.Api.Data;
using GameStore.Api.Dtos;
using GameStore.Api.Endpoints;
using GameStore.Api.Models;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddValidation();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:5174")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
builder.AddGameStoreDb();


var app = builder.Build();

app.UseCors();

app.MapGamesEndpoints();

app.MapGenresEndpoints();

app.MigrateDb();

app.Run();
