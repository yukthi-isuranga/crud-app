import prisma from '@/app/lib/prisma';
import { NextResponse } from 'next/server';

interface User {
  id: number;
  name: string;
  email: string;
}
export async function POST(res: Request) {
  const data: User = await res.json();

  console.log(data);
  const updateData = await prisma.user.update({
    where: {
      id: data.id,
    },
    data: {
      email: data.email,
      name: data.name,
    },
  });
  return NextResponse.json(updateData);
}

export async function DELETE(
  req: Request,
  params: { params: Promise<{ id: string }> },
) {
  const id = Number((await params.params).id);
  console.log(id);
  const deleteData = await prisma.user.delete({ where: { id } });
  return NextResponse.json(deleteData);
}

// export async function DELETE(
//   req: Request,
//   context: { params: Promise<{ id: string }> },
// ) {
//   if (!(await context.params).id) {
//     return NextResponse.json({ error: 'ID is required' }, { status: 400 });
//   }

//   const id = Number((await context.params).id);

//   if (Number.isNaN(id)) {
//     return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
//   }

//   const deletedUser = await prisma.user.delete({
//     where: { id },
//   });

//   return NextResponse.json(deletedUser);
// }
