export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
    let about = await prisma.aboutSection.findFirst();

    if (!about) {
        about = await prisma.aboutSection.create({
            data: {
                title: "خبرة تمتد لأكثر من 30 عاماً في صناعة المنتجات الأسمنتية",
                description: "يعتبر مصنع برج العرب من المصانع الرائدة في مدينة الإسكندرية، حيث نتخصص في إنتاج كافة أشكال وألوان الإنترلوك والبردورات بأعلى معايير الجودة العالمية.",
                experienceYears: 30,
                imagePath: "/images/about-factory.png",
            }
        });
    }

    return NextResponse.json(about, {
        headers: { 'Cache-Control': 'no-store, max-age=0' }
    });
}

export async function PUT(request: Request) {
    const session = await getServerSession(authOptions);
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    const { id, updatedAt, ...data } = await request.json();
    const about = await prisma.aboutSection.findFirst();

    if (!about) {
        const newAbout = await prisma.aboutSection.create({ data });
        return NextResponse.json(newAbout);
    }

    const updatedAbout = await prisma.aboutSection.update({
        where: { id: about.id },
        data
    });

    return NextResponse.json(updatedAbout);
}
