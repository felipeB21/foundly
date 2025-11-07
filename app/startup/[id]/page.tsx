/* eslint-disable @next/next/no-img-element */
"use server";
import StarButton from "@/components/action/star-bnt";
import NotFoundComponent from "@/components/NotFound";
import { getSession } from "@/lib/auth-actions";
import { Startup } from "@/types/user";
import Link from "next/link";

export default async function StartupIdPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await getSession();
  const { id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/startup/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok)
    return (
      <NotFoundComponent
        title="Startup not found"
        message="The startup you’re looking for doesn’t exist or may have been removed."
      />
    );

  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/startup/${id}/view`, {
    method: "POST",
    cache: "no-store",
  }).catch((err) => console.error("Failed to record view:", err));

  const startup: Startup = await res.json();

  const starred = startup.stars?.some(
    (star: { userId: string }) => star.userId === session?.user?.id
  );

  return (
    <section className="mt-10">
      <div className="flex gap-3 items-start">
        <img
          src={startup.image}
          alt="image"
          width={32}
          height={32}
          className="w-8 h-8 object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold text-white">{startup.name}</h1>
          <p className="text-sm mt-2">{startup.description}</p>
          <div className="mt-5 text-xs flex items-center justify-between gap-5">
            <Link
              href={`https://${startup.url}`}
              target="_blank"
              className="hover:underline flex gap-1.5"
            >
              {`https://${startup.url}`}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-3.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </Link>
            <Link
              className="flex items-center gap-2 btn btn-ghost"
              href={`/user/${startup.user?.username}`}
            >
              <img
                src={startup.user?.image}
                alt="User"
                className="w-8 h-8 rounded-full"
              />
              <div className="flex flex-col items-start">
                <span>{startup.user?.name}</span>
                <span className="text-[9px] text-primary">
                  @{startup.user?.username}
                </span>
              </div>
            </Link>
          </div>
          <div className="mt-2 flex items-center gap-10 text-xs">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-3.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>

                <p>{startup._count?.views}</p>
              </div>
              <StarButton
                startupId={id}
                initialCount={startup._count?.stars || 0}
                initialStarred={starred || false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
