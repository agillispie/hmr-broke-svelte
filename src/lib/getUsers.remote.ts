import { query } from "$app/server";

export const getUsers = query(async () => {
  const users = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + "@example.com"}`,
  }));
  return users;
})