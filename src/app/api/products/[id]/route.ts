export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idStr } = await params;
  const id = parseInt(idStr);
  const product = await prisma.product.findUnique({
    where: { id }
  });

  if (!product) {
    return new NextResponse("Not Found", { status: 404 });
  }

  return NextResponse.json(product);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id: idStr } = await params;
  const id = parseInt(idStr);
  const { id: _, updatedAt, createdAt, ...data } = await request.json();

  try {
    const product = await prisma.product.update({
      where: { id },
      data: {
        ...data,
        price: parseFloat(data.price) || 0
      }
    });
    return NextResponse.json(product);
  } catch (error) {
    console.error("Update failed:", error);
    return new NextResponse("Update Failed", { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id: idStr } = await params;
  const id = parseInt(idStr);
  await prisma.product.delete({
    where: { id }
  });

  return new NextResponse(null, { status: 204 });
}
