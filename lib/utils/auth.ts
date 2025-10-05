import bcrypt from 'bcryptjs'
import { signToken, verifyToken } from './jwt'

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash)
}

export async function authenticateAdmin(username: string, password: string): Promise<string | null> {
  const ADMIN_ID = process.env.ADMIN_ID!
  const ADMIN_PW = process.env.ADMIN_PW!

  if (username === ADMIN_ID && password === ADMIN_PW) {
    const token = await signToken({ username, role: 'admin' }, '7d')
    return token
  }

  return null
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  const payload = await verifyToken(token)
  return payload !== null && payload.role === 'admin'
}
