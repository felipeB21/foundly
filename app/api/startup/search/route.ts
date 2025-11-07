import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = await new URL(req.url);
  const query = searchParams.get("query") || "";

  if (!query.trim()) {
    return NextResponse.json([], { status: 200 });
  }

  try {
    const startups = await prisma.startup.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
          { user: { username: { contains: query, mode: "insensitive" } } },
        ],
      },
      include: {
        stars: { select: { startupId: true, userId: true } },
        user: true,
        _count: { select: { stars: true, views: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    return NextResponse.json(startups);
  } catch (error) {
    console.error("Error searching startups:", error);
    return NextResponse.json(
      { error: "Failed to search startups" },
      { status: 500 }
    );
  }
}
