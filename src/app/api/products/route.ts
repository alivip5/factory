export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { updatedAt: 'desc' }
  });
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  console.log("POST /api/products - Session:", session ? "Found" : "Not Found");

  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const json = await request.json();
  const product = await prisma.product.create({
    data: json
  });

  return NextResponse.json(product);
}
