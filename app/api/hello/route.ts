import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || 'World';
  
  const response = {
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
    userAgent: request.headers.get('user-agent'),
    ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
    method: 'GET',
    path: '/api/hello',
  };

  return NextResponse.json(response, {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=60',
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = body.name || 'World';
    
    const response = {
      message: `Hello, ${name}! (via POST)`,
      timestamp: new Date().toISOString(),
      receivedData: body,
      method: 'POST',
      path: '/api/hello',
    };

    return NextResponse.json(response, { status: 200 });
  } catch {
    return NextResponse.json(
      { 
        error: 'Invalid JSON in request body',
        timestamp: new Date().toISOString(),
      },
      { status: 400 }
    );
  }
}
