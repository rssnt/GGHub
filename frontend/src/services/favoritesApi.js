import api from "./backendApi";

export async function getFavorites(
  userId
) {
  const response = await api.get(
    `favorites/?user_id=${userId}`
  );

  return response.data;
}

export async function addFavorite(data) {
  const response = await api.post(
    "favorites/add/",
    data
  );

  return response.data;
}

export async function updateFavorite(
  favoriteId,
  data
) {
  const response = await api.patch(
    `favorites/${favoriteId}/update/`,
    data
  );

  return response.data;
}

export async function removeFavorite(
  favoriteId
) {
  const response = await api.delete(
    `favorites/${favoriteId}/`
  );

  return response.data;
}