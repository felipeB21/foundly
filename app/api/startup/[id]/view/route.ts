import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-actions";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const session = await getSession();
    const ip = session?.session.ipAddress || null;

    const userId = session?.user?.id || null;

    const existingView = await prisma.view.findFirst({
      where: {
        startupId: id,
        OR: [
          { userId: userId ?? undefined },
          { ipAddress: ip !== "unknown" ? ip : undefined },
        ],
      },
    });

    if (existingView) {
      return NextResponse.json({ message: "Already viewed" }, { status: 200 });
    }

    const view = await prisma.view.create({
      data: {
        startupId: id,
        userId,
        ipAddress: ip,
      },
    });

    return NextResponse.json(view, { status: 201 });
  } catch (err) {
    console.error("Error updating startup views:", err);
    return NextResponse.json(
      { error: "Failed to update views" },
      { status: 500 }
    );
  }
}
