import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth-actions";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id: startupId } = await params;
  try {
    const session = await getSession();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const userId = session.user.id;

    const existingStar = await prisma.startupStar.findUnique({
      where: { userId_startupId: { userId, startupId } },
    });

    let starred: boolean;

    if (existingStar) {
      await prisma.startupStar.delete({
        where: { userId_startupId: { userId, startupId } },
      });
      starred = false;
    } else {
      await prisma.startupStar.create({ data: { userId, startupId } });
      starred = true;
    }

    const totalStars = await prisma.startupStar.count({ where: { startupId } });
    console.log(starred, totalStars);

    return NextResponse.json({ ok: true, starred, totalStars });
  } catch (err) {
    console.error("Error updating star:", err);
    return NextResponse.json(
      { error: "Failed to update star" },
      { status: 500 }
    );
  }
}
