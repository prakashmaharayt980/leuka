export type UserRole = "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // NOTE: plain text for demo only
  role: UserRole;
}

export interface Session {
  token: string;
  userId: string;
  createdAt: number;
}

const users = new Map<string, User>();
const sessions = new Map<string, Session>();

// Seed an admin user for demo purposes
const adminEmail = "admin@lauka.local";
if (![...users.values()].some((u) => u.email === adminEmail)) {
  const id = "admin-1";
  users.set(id, {
    id,
    name: "Admin",
    email: adminEmail,
    password: "admin123", // demo only
    role: "admin",
  });
}

export function findUserByEmail(email: string): User | undefined {
  return [...users.values()].find((u) => u.email === email);
}

export function createUser(data: Omit<User, "id">): User {
  const id = `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const user: User = { id, ...data };
  users.set(id, user);
  return user;
}

export function getUserById(id: string): User | undefined {
  return users.get(id);
}

export function createSession(userId: string): Session {
  const token = `sess_${Math.random().toString(36).slice(2)}_${Date.now()}`;
  const session: Session = { token, userId, createdAt: Date.now() };
  sessions.set(token, session);
  return session;
}

export function getSession(token: string | undefined | null): Session | undefined {
  if (!token) return undefined;
  return sessions.get(token);
}

export function deleteSession(token: string): void {
  sessions.delete(token);
}


