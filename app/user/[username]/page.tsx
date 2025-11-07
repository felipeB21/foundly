/* eslint-disable @next/next/no-img-element */
"use server";
import NotFoundComponent from "@/components/NotFound";
import { getSession } from "@/lib/auth-actions";
import Image from "next/image";
import { User } from "@/types/user";
import Link from "next/link";
import StarButton from "@/components/action/star-bnt";
export default async function UserProfile({
  params,
}: {
  params: { username: string };
}) {
  const session = await getSession();
  let isUserProfile = false;

  const { username } = await params;
  const userRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/${username}`,
    {
      cache: "no-store",
    }
  );

  if (!userRes.ok) {
    return (
      <NotFoundComponent
        title="User not found"
        message="The user you’re looking for doesn’t exist or may have been removed."
      />
    );
  }
  const user: User = await userRes.json();

  if (session && user.id === session.user.id) {
    isUserProfile = true;
  }

  return (
    <div className="mt-10">
      <div className="flex items-center gap-5">
        <Image
          src={user.image}
          alt="Image"
          width={100}
          height={100}
          className="avatar rounded-full w-auto h-auto"
          priority
        />
        <div className="flex flex-col gap-5">
          <div>
            <h1 className="text-2xl font-semibold">{user.name}</h1>
            <div className="flex items-center gap-0.5  text-primary">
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
                  d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 1 0-2.636 6.364M16.5 12V8.25"
                />
              </svg>
              <span className="font-medium cursor-default text-xs">
                {user.username}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link
              className="flex items-center gap-0.5 hover:link"
              href={`mailto:${user.publicEmail}`}
            >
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
                  d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                />
              </svg>

              <span>{user.publicEmail}</span>
            </Link>
            {user.twitter && (
              <Link
                href={`https://x.com/${user.twitter}`}
                target="_blank"
                className="flex items-center gap-0.5 hover:link"
              >
                <Image
                  src={
                    "https://cdn.brandfetch.io/idS5WhqBbM/theme/#/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1692089093721"
                  }
                  alt="x"
                  width={13}
                  height={13}
                />

                <span>{user.twitter}</span>
              </Link>
            )}
            {user.linkedin && (
              <Link
                href={`https://linkedin.com/in//${user.linkedin}`}
                target="_blank"
                className="flex items-center gap-0.5 hover:link"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  x="0px"
                  y="0px"
                  width="100"
                  height="100"
                  viewBox="0 0 48 48"
                  className="size-4"
                >
                  <path
                    fill="#0288D1"
                    d="M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5V37z"
                  ></path>
                  <path
                    fill="#FFF"
                    d="M12 19H17V36H12zM14.485 17h-.028C12.965 17 12 15.888 12 14.499 12 13.08 12.995 12 14.514 12c1.521 0 2.458 1.08 2.486 2.499C17 15.887 16.035 17 14.485 17zM36 36h-5v-9.099c0-2.198-1.225-3.698-3.192-3.698-1.501 0-2.313 1.012-2.707 1.99C24.957 25.543 25 26.511 25 27v9h-5V19h5v2.616C25.721 20.5 26.85 19 29.738 19c3.578 0 6.261 2.25 6.261 7.274L36 36 36 36z"
                  ></path>
                </svg>

                <span>{user.twitter}</span>
              </Link>
            )}
            {isUserProfile && !user.twitter && !user.linkedin ? (
              <span className="text-stone-500 cursor-default">
                (Add socials in your settings)
              </span>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      <section className="mt-14">
        {user.startups && user.startups.length > 0 ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {user.startups?.map((startup) => {
              const isStarred = startup.stars?.some(
                (star) => star.userId === session?.user.id
              );

              return (
                <li
                  key={startup.id}
                  className="border border-primary/40 bg-neutral-900 rounded-2xl p-5 flex flex-col justify-between"
                >
                  <Link href={`/startup/${startup.id}`} className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={startup.image}
                        alt={startup.name}
                        width={32}
                        height={32}
                        className="w-8 h-8 object-cover"
                      />
                      <span className="text-sm font-medium text-white truncate">
                        {startup.name}
                      </span>
                    </div>

                    <p
                      className="text-xs leading-snug line-clamp-3 overflow-hidden"
                      title={startup.description}
                    >
                      {startup.description}
                    </p>
                  </Link>

                  <div className="mt-4 pt-3 border-t border-primary-500/20 flex items-center justify-between">
                    <Link
                      href={`https://${startup.url}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs text-primary-500 hover:underline w-max"
                    >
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
                      Visit
                    </Link>

                    <div className="flex items-center gap-3 text-xs">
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

                        <p>{startup._count?.views || 0}</p>
                      </div>

                      <StarButton
                        initialCount={startup._count?.stars || 0}
                        initialStarred={isStarred || false}
                        startupId={startup.id}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <>
            {isUserProfile ? (
              <p>You don&apos;t have startups</p>
            ) : (
              <p>This user hasent startups yet</p>
            )}
          </>
        )}
      </section>
    </div>
  );
}
