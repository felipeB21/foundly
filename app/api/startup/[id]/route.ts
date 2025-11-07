import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  try {
    const startup = await prisma.startup.findUnique({
      where: { id },
      include: {
        stars: { select: { startupId: true, userId: true } },
        user: { select: { id: true, name: true, username: true, image: true } },
        _count: { select: { stars: true, views: true } },
      },
    });

    if (!startup)
      return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ ...startup });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
