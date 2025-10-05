import { SignJWT, jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!)

export async function signToken(payload: any, expiresIn: string = '7d') {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(JWT_SECRET)

  return token
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload
  } catch (error) {
    return null
  }
}

export async function generateDownloadToken(fileId: string): Promise<string> {
  return await signToken({ fileId, type: 'download' }, '15m')
}

export async function verifyDownloadToken(token: string): Promise<string | null> {
  const payload = await verifyToken(token)
  if (payload && payload.type === 'download' && typeof payload.fileId === 'string') {
    return payload.fileId
  }
  return null
}
