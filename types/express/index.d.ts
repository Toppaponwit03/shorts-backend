// types/express/index.d.ts

import { JwtPayload } from 'jsonwebtoken';

export interface JwtUserPayload extends JwtPayload {
  id: string;
  email: string;
  role?: string;
}

declare global {
  namespace Express {
    interface Request {
      user: JwtUserPayload;
    }
  }
}

export {}; // ← สำคัญ! เพื่อไม่ให้ TypeScript มองไฟล์นี้เป็น global script
