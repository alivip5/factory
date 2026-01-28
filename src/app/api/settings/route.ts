import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const dynamic = 'force-dynamic';

export async function GET() {
    const configs = await prisma.siteConfig.findMany();

    // Default settings if empty
    if (configs.length === 0) {
        const defaults = [
            { key: 'site_phone', value: '+20 123 456 7890', label: 'رقم الهاتف' },
            { key: 'site_whatsapp', value: '201234567890', label: 'رقم الواتساب' },
            { key: 'site_email', value: 'info@elporg-factory.com', label: 'البريد الإلكتروني' },
            { key: 'site_address', value: 'القاهرة، مصر', label: 'العنوان' },
            { key: 'site_facebook', value: '#', label: 'فيسبوك' },
            { key: 'site_instagram', value: '#', label: 'إنستجرام' },
        ];

        for (const item of defaults) {
            await prisma.siteConfig.create({ data: item });
        }

        return NextResponse.json(await prisma.siteConfig.findMany());
    }

    return NextResponse.json(configs);
}

export async function PUT(request: Request) {
    const session = await getServerSession(authOptions);
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    const configs = await request.json(); // Array of { key, value }

    for (const item of configs) {
        await prisma.siteConfig.update({
            where: { key: item.key },
            data: { value: item.value }
        });
    }

    return NextResponse.json({ success: true });
}
