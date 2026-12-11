const API_URL =
  import.meta.env.VITE_API_URL || "https://jsonplaceholder.typicode.com/posts";

export async function fetchPosts(signal) {
  let response;

  try {
    response = await fetch(API_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Network connection failed. Check your internet and try again.");
  }

  if (!response.ok) {
    throw new Error(`API request failed (${response.status} ${response.statusText}).`);
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("The API returned invalid JSON.");
  }

  const list = Array.isArray(payload)
    ? payload
    : payload?.data ?? payload?.results ?? payload?.items;

  if (!Array.isArray(list)) {
    throw new Error("Unexpected API format. Expected a list of records.");
  }

  return list;
}