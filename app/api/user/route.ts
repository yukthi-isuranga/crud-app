import prisma from '@/app/lib/prisma';
import Error from 'next/error';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json();

    // Optional: basic validation
    if (!email || !name) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 },
      );
    }

    // Save to database
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
      },
    });

    return NextResponse.json({ message: 'Successfully saved', newUser });
  } catch (error: Error) {
    console.error(error);

    // Handle unique email error
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 },
    );
  }
}

interface User {
  id: number;
  name: string;
  email: string;
}

export async function GET() {
  const data = await prisma.user.findMany();

  return NextResponse.json(data);
}
