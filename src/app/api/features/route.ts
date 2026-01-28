export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const features = await prisma.feature.findMany({
    orderBy: { id: 'asc' }
  });
  return NextResponse.json(features, {
    headers: { 'Cache-Control': 'no-store, max-age=0' }
  });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const json = await request.json();
  const feature = await prisma.feature.create({
    data: json
  });

  return NextResponse.json(feature);
}

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const json = await request.json();
  const { id, ...data } = json;

  const feature = await prisma.feature.update({
    where: { id },
    data
  });

  return NextResponse.json(feature);
}

export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = parseInt(searchParams.get('id') || '0');

  await prisma.feature.delete({
    where: { id }
  });

  return new NextResponse(null, { status: 204 });
}
