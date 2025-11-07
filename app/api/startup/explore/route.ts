import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET() {
  try {
    const startup = await prisma.startup.findMany({
      include: {
        stars: { select: { startupId: true, userId: true } },
        user: true,
        _count: {
          select: {
            stars: true,
            views: true,
          },
        },
      },
      orderBy: { popularityScore: { sort: "desc" } },
    });
    if (!startup)
      return NextResponse.json(
        { error: "Startups not found" },
        { status: 404 }
      );
    return NextResponse.json(startup, { status: 201 });
  } catch (err) {
    console.error("Error founding startups:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
