import { z } from "zod";
import { getSession } from "@/lib/auth-actions";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { fetchFavicon } from "@/utils/fetch-icon";

const startupSchema = z.object({
  name: z.string().min(1, "Name is too short"),
  description: z.string().min(10, "Description is too short"),
  url: z
    .string()
    .refine(
      (value) => /\.(com|net|org|io|app|dev|ai|co|tech)$/i.test(value),
      "URL must end with a valid domain (.com, .io, etc.)"
    ),
  twitter: z.string().optional().or(z.literal("")),
  linkedin: z.string().optional().or(z.literal("")),
});

async function fetchOpenPageRank(domain: string) {
  try {
    const apiUrl = `https://openpagerank.com/api/v1.0/getPageRank?domains%5B0%5D=${domain}`;
    const res = await fetch(apiUrl, {
      headers: { "API-OPR": process.env.OPENPAGERANK_API_KEY! },
      cache: "no-store",
    });

    if (!res.ok)
      throw new Error(`Failed to fetch OpenPageRank (${res.status})`);

    const data = await res.json();
    const rank = data?.response?.[0]?.page_rank_decimal ?? null;
    return rank;
  } catch (error) {
    console.error("Error fetching OpenPageRank:", error);
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const body = await req.json();
    const parseResult = startupSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.message },
        { status: 400 }
      );
    }

    const { name, description, url, twitter, linkedin } = parseResult.data;

    const cleanedUrl = url
      .replace(/^https?:\/\//i, "")
      .replace(/^www\./i, "")
      .replace(/\/+$/, "");

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const existingStartup = await prisma.startup.findUnique({
      where: { url: cleanedUrl },
    });
    if (existingStartup) {
      return NextResponse.json(
        { error: "Startup already exists" },
        { status: 409 }
      );
    }

    const faviconUrl = await fetchFavicon(cleanedUrl);

    const pageRank = await fetchOpenPageRank(cleanedUrl);

    const startup = await prisma.startup.create({
      data: {
        name,
        description,
        url: cleanedUrl,
        twitter,
        linkedin,
        image: faviconUrl,
        userId: user.id,
        popularityScore: pageRank,
      },
    });

    return NextResponse.json(startup, { status: 201 });
  } catch (err) {
    console.error("Error creating startup:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
