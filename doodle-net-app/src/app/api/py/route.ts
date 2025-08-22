// Optional: small helper to surface health status of Python function via Next for local dev
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ status: 'ok' });
}



