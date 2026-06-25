export async function fetchNotifications(page = 1, filter = "All") {
const TOKEN = import.meta.env.VITE_TOKEN;
  let url = `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=10`;

  if (filter && filter !== "All") {
    url += `&notification_type=${filter}`;
  }

  console.log("URL:", url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  console.log("Status:", response.status);

  const data = await response.text();
  console.log("Response:", data);

  if (!response.ok) {
    throw new Error(`Failed: ${response.status}`);
  }

  return JSON.parse(data);
}