"use client";
import { changeUserSettings, signOut } from "@/lib/auth-actions";
import LoginBtn from "./login-btn";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth";
import PublishStartupBtn from "../publish-startup-btn";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type Session = typeof auth.$Infer.Session;

interface Toast {
  message: string;
  type: "info" | "success" | "warning" | "error";
}

export default function ToggleSession({ session }: { session: Session }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(session?.user.name ?? "");
  const [username, setUsername] = useState(session?.user.username ?? "");
  const [publicEmail, setPublicEmail] = useState(
    session?.user.publicEmail ?? session?.user.email ?? ""
  );
  const [twitter, setTwitter] = useState(session?.user.twitter ?? "");
  const [linkedin, setLinkedin] = useState(session?.user.linkedin ?? "");
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<Toast | null>(null);

  const router = useRouter();

  if (!session) return <LoginBtn />;

  const showToast = (message: string, type: Toast["type"]) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const handleSave = async () => {
    startTransition(async () => {
      const basicInfoChanged =
        name !== session.user.name || publicEmail !== session.user.publicEmail;
      const usernameChanged = username !== session.user.username;

      const socialLinksChanged =
        twitter.trim() !== session.user.twitter ||
        linkedin.trim() !== session.user.linkedin;

      if (!basicInfoChanged && !socialLinksChanged && !usernameChanged) {
        showToast("No changes made", "warning");
        setOpen(false);
        return;
      }

      if (basicInfoChanged) {
        if (!name.trim() || !publicEmail.trim()) {
          showToast("Name and email cannot be empty", "error");
          return;
        }
      }

      try {
        // Creamos un objeto con los campos que han cambiado
        const updatedFields: {
          name?: string;
          username?: string;
          publicEmail?: string;
          twitter?: string;
          linkedin?: string;
        } = {};

        if (name !== session.user.name) updatedFields.name = name;
        if (usernameChanged) updatedFields.username = username;
        if (publicEmail !== session.user.publicEmail)
          updatedFields.publicEmail = publicEmail;
        if (twitter.trim() !== session.user.twitter)
          updatedFields.twitter = twitter;
        if (linkedin.trim() !== session.user.linkedin)
          updatedFields.linkedin = linkedin;

        await changeUserSettings(updatedFields);

        showToast("Settings updated successfully!", "success");
        setOpen(false);

        // Si cambió el username, hacemos push a la nueva URL
        if (usernameChanged) router.push(`/user/${username}`);
      } catch (err: any) {
        const errorMessage =
          err.message.replace("Validation error: ", "") ||
          "An unexpected error occurred";

        if (errorMessage === "Username is already taken") {
          setUsername(session.user.username);
        }

        showToast(errorMessage, "error");
      }
    });
  };

  return (
    <>
      <div className="flex items-center gap-5">
        <PublishStartupBtn />
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-primary">
            <div className="flex items-center gap-2">
              <Image
                src={session.user.image as string}
                alt="User avatar"
                width={32}
                height={32}
                className="w-auto h-auto rounded-full"
                priority
              />
              <span
                className="text-sm max-w-[120px] truncate"
                title={session.user.name}
              >
                {session.user.name}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </div>
          </div>
          <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow">
            <li>
              <Link href={`/user/${session.user.username}`}>Profile</Link>
            </li>
            <li>
              <button
                onClick={() => setOpen(true)}
                className="w-full text-left"
              >
                Settings
              </button>
            </li>
            <li>
              <button onClick={handleSignOut}>Logout</button>
            </li>
          </ul>
        </div>
      </div>

      {open && (
        <div className="modal modal-open h-screen" role="dialog">
          <div className="modal-box">
            <h3 className="text-2xl font-semibold">Settings</h3>
            <p className="text-sm text-stone-400 leading-relaxed mt-2">
              Basic user info
            </p>
            <div>
              <div className="mt-4">
                <div className="flex items-center gap-4">
                  <label className="floating-label">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input input-bordered w-full"
                    />
                    <span>Name</span>
                  </label>
                  <label className="floating-label">
                    <input
                      type="text"
                      id="username"
                      name="username"
                      placeholder="Username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="input input-bordered w-full"
                    />
                    <span>Username</span>
                  </label>
                </div>
              </div>

              <div className="mt-4">
                <label className="floating-label">
                  <input
                    type="email"
                    id="publicEmail"
                    name="publicEmail"
                    placeholder="Email"
                    value={publicEmail}
                    onChange={(e) => setPublicEmail(e.target.value)}
                    className="input input-bordered w-full"
                  />
                  <span>Email</span>
                </label>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mt-5">
              Social user info
            </p>
            <div className="mt-3 flex items-center gap-4">
              <label className="input input-bordered flex items-center gap-2">
                <span className="text-sm ">x.com/</span>
                <input
                  type="text"
                  id="twitter"
                  name="twitter"
                  placeholder="username"
                  value={twitter}
                  onChange={(e) => setTwitter(e.target.value)}
                  className="flex-1"
                />
              </label>
              <label className="input input-bordered flex items-center gap-2">
                <span className="text-sm ">linkedin.com/in/</span>
                <input
                  type="text"
                  id="linkedin"
                  name="linkedin"
                  placeholder="profile"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="flex-1"
                />
              </label>
            </div>

            <div className="modal-action">
              <button
                onClick={handleSave}
                className="btn btn-primary"
                disabled={isPending}
              >
                {isPending ? "Saving..." : "Save"}
              </button>
              <button onClick={() => setOpen(false)} className="btn">
                Close
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setOpen(false)} />
        </div>
      )}

      {toast && (
        <div className="toast toast-end z-9999">
          <div
            className={`alert ${
              toast.type === "success"
                ? "alert-success"
                : toast.type === "error"
                ? "alert-error"
                : toast.type === "warning"
                ? "alert-warning"
                : "alert-info"
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </>
  );
}
