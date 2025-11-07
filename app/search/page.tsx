/* eslint-disable @next/next/no-img-element */
"use server";
import { getSession } from "@/lib/auth-actions";
import Image from "next/image";
import Link from "next/link";
import { Startup } from "@/types/user";
import NotFoundComponent from "@/components/NotFound";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const params = await searchParams;
  const query = params.query || "";
  const session = await getSession();

  if (!query.trim()) {
    return (
      <section className="w-full flex flex-col items-center py-16">
        <h1 className="text-2xl font-bold mb-4 text-center">
          🔍 Search a startup
        </h1>
        <p className="text-gray-400 text-sm">
          Escribí el nombre o descripción de una startup para buscar.
        </p>
      </section>
    );
  }

  const res = await fetch(
    `${
      process.env.NEXT_PUBLIC_API_URL
    }/api/startup/search?query=${encodeURIComponent(query)}`,
    { cache: "no-store" }
  );

  const startups = await res.json();

  return (
    <section className="w-full flex flex-col items-center py-8">
      <h1 className="font-medium mb-5 text-center">
        {startups.length > 0 ? (
          `We found ${startups.length} startups related`
        ) : (
          <NotFoundComponent
            title="Try another search"
            message={`We couldn't find the startup "${query}"`}
          />
        )}
      </h1>

      {startups && startups.length > 0 ? (
        <div className="w-full max-w-5xl overflow-x-auto shadow-lg rounded-2xl border border-white/10 bg-neutral-900/60 backdrop-blur-md">
          <table className="min-w-full divide-y divide-white/10 text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wider bg-neutral-800/70">
                <th className="px-6 py-3 text-left w-3/4">Startup</th>
                <th className="px-6 py-3 text-left">CEO</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/10">
              {startups.map((startup: Startup, index: number) => {
                const starred = startup.stars?.some(
                  (star) => star.userId === session?.user?.id
                );

                return (
                  <tr
                    key={startup.id}
                    className="hover:bg-neutral-800/40 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <Link
                        href={`/startup/${startup.id}`}
                        className="flex items-start gap-4 group"
                      >
                        <img
                          src={startup.image}
                          alt="Startup img"
                          className="w-10 h-10 rounded-lg object-cover border border-white/10"
                          width={32}
                          height={32}
                        />

                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-violet-400">
                              #{index + 1}
                            </span>
                            <h2 className="font-semibold group-hover:text-violet-400 transition-colors">
                              {startup.name}
                            </h2>
                          </div>

                          <p className="text-xs text-gray-400 max-w-md line-clamp-2">
                            {startup.description || ""}
                          </p>

                          <div className="flex items-center gap-4 text-xs mt-2">
                            <div className="flex items-center gap-1">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-3.5 h-3.5"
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
                              <span>{startup._count?.views || 0}</span>
                            </div>

                            <div className="flex items-center gap-1 ">
                              {starred ? (
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                  className="size-3.5"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              ) : (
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
                                    d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                                  />
                                </svg>
                              )}
                              <span>{startup._count?.stars || 0}</span>
                            </div>

                            <div className="flex items-center gap-1 ">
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
                                  d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
                                />
                              </svg>
                              <span>{startup.popularityScore || 0}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </td>

                    <td className="px-6 py-4">
                      <Link
                        href={`/user/${startup.user?.username}`}
                        className="flex items-center gap-2 hover:text-violet-400 transition-colors"
                      >
                        <Image
                          src={startup.user?.image as string}
                          alt={`Image from ${startup.user?.name}`}
                          width={32}
                          height={32}
                          className="rounded-full border border-white/10"
                        />
                        <span className="text-sm">{startup.user?.name}</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
