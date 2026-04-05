import type {
  GameSummary,
  GameDetails,
  CreateGameDto,
  UpdateGameDto,
  Genre,
} from "../types";

const API_BASE = "/api";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const gamesApi = {
  getAll: () => request<GameSummary[]>("/games"),

  getById: (id: number) => request<GameDetails>(`/games/${id}`),

  create: (data: CreateGameDto) =>
    request<GameDetails>("/games", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: number, data: UpdateGameDto) =>
    request<void>(`/games/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    request<void>(`/games/${id}`, { method: "DELETE" }),
};

export const genresApi = {
  getAll: () => request<Genre[]>("/genres"),
};
