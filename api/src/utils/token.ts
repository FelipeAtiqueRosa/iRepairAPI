import jwt, { SignOptions } from 'jsonwebtoken'

interface TokenPayload {
    id: number    // mesmo campo do model User gerado pelo Prisma
    email: string
}

interface TokenPayload {
  id: number
  email: string
  iat: number
  exp: number
}

export function verifyToken(token: string): TokenPayload {
  const secret = process.env.JWT_SECRET!
  const decoded = jwt.verify(token, secret) as TokenPayload
  return decoded
}

export function generateToken(payload: TokenPayload): string {
  const secret = process.env.JWT_SECRET!
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d'

  return jwt.sign(payload, secret, {
    expiresIn: expiresIn as SignOptions['expiresIn'],
  })
}