export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
    let hero = await prisma.heroSection.findFirst();

    // Create default if not exists
    if (!hero) {
        hero = await prisma.heroSection.create({
            data: {
                title: "الريادة في صناعة الإنترلوك والبلاط الإسمنتي",
                subtitle: "مصنع برج العرب للمنتجات الأسمنتية",
                description: "جودة عالية • أسعار تنافسية • خدمة متميزة",
                imagePath: "/images/hero-bg.png",
            }
        });
    }

    return NextResponse.json(hero);
}

export async function PUT(request: Request) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const { id, updatedAt, ...data } = await request.json();
    const hero = await prisma.heroSection.findFirst();

    if (!hero) {
        const newHero = await prisma.heroSection.create({ data });
        return NextResponse.json(newHero);
    }

    const updatedHero = await prisma.heroSection.update({
        where: { id: hero.id },
        data
    });

    return NextResponse.json(updatedHero);
}
