using Microsoft.AspNetCore.SignalR.Protocol;

namespace GameStore.Api.Dtos;

public record GameSummaryDtos
(
    int Id,
    string Name,
    string Genre,
    decimal Price,
    DateOnly ReleaseDate
);