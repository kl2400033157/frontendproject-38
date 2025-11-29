// Frontend storage for user credentials and session
interface UserWithPassword {
  id: string
  email: string
  name: string
  role: "user" | "admin" | "instructor"
  password: string // In real app, this would be hashed
}

export interface User {
  id: string
  email: string
  name: string
  role: "user" | "admin" | "instructor"
}

interface UserCredentials {
  email: string
  password: string
  name: string
}

// Storage keys
const STORAGE_KEY_USERS = "webinarhub_users"
const STORAGE_KEY_SESSION = "webinarhub_session"

// Hardcoded admin credentials
const ADMIN_CREDENTIALS: UserWithPassword = {
  id: "admin-1",
  email: "admin@admin.com",
  name: "Admin User",
  role: "admin",
  password: "admin123",
}

// Initialize storage with admin user
const initializeStorage = (): UserWithPassword[] => {
  if (typeof window === "undefined") return [ADMIN_CREDENTIALS]

  const stored = localStorage.getItem(STORAGE_KEY_USERS)
  if (stored) {
    try {
      const users = JSON.parse(stored)
      // Ensure admin user exists
      const adminExists = users.some((u: UserWithPassword) => u.email === ADMIN_CREDENTIALS.email)
      if (!adminExists) {
        users.push(ADMIN_CREDENTIALS)
        localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users))
      }
      return users
    } catch {
      return [ADMIN_CREDENTIALS]
    }
  }

  // Initialize with admin user
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify([ADMIN_CREDENTIALS]))
  return [ADMIN_CREDENTIALS]
}

// Get all users (for internal use)
const getUsersWithPassword = (): UserWithPassword[] => {
  return initializeStorage()
}

// Get user by email (for internal use)
const getUserByEmailWithPassword = (email: string): UserWithPassword | undefined => {
  const users = getUsersWithPassword()
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase())
}

// Create new user
export const createUser = (credentials: UserCredentials): User => {
  const users = getUsersWithPassword()

  // Check if user already exists
  if (getUserByEmailWithPassword(credentials.email)) {
    throw new Error("User with this email already exists")
  }

  const newUser: UserWithPassword = {
    id: `user-${Date.now()}`,
    email: credentials.email.toLowerCase(),
    name: credentials.name,
    role: "user",
    password: credentials.password,
  }

  users.push(newUser)
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users))
  
  // Return user without password
  const { password: _, ...userWithoutPassword } = newUser
  return userWithoutPassword
}

// Authenticate user
export const authenticateUser = (email: string, password: string): User | null => {
  const user = getUserByEmailWithPassword(email)
  if (user && user.password === password) {
    // Don't return password in user object
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  }
  return null
}

// Save session
export const saveSession = (user: User): void => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(user))
}

// Get current session
export const getSession = (): User | null => {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem(STORAGE_KEY_SESSION)
  if (!stored) return null

  try {
    return JSON.parse(stored) as User
  } catch {
    return null
  }
}

// Clear session
export const clearSession = (): void => {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY_SESSION)
}

// Get user by id (safe)
export const getUserById = (id: string): User | null => {
  const users = getUsersWithPassword()
  const found = users.find((u) => u.id === id)
  if (!found) return null
  const { password: _, ...safe } = found
  return safe
}

// Update user's name
export const updateUserName = (userId: string, newName: string): User | null => {
  const users = getUsersWithPassword()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return null
  users[idx].name = newName
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users))
  const { password: _, ...safe } = users[idx]
  return safe
}

// Change password with current password check
export const changePassword = (
  userId: string,
  currentPassword: string,
  newPassword: string,
): boolean => {
  const users = getUsersWithPassword()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return false
  if (users[idx].password !== currentPassword) return false
  users[idx].password = newPassword
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users))
  return true
}

// Initialize on import
if (typeof window !== "undefined") {
  initializeStorage()
}

