"use client";

import { useState, useEffect } from "react";
import FoundlyLink from "@/components/foundly-link";
import { Button } from "@/components/ui/stateful-button";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface User {
  id: string;
  name: string;
  image?: string;
}

interface Startup {
  id: string;
  name: string;
  image?: string;
  description?: string;
  user: User;
}

export default function PublishPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [success, setSuccess] = useState(false);
  const [startups, setStartups] = useState<Startup[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchStartups = async () => {
      try {
        const res = await fetch("/api/startup", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Failed to fetch startups");
        }

        const data = await res.json();

        const shuffled = data.sort(() => Math.random() - 0.5);

        setStartups(shuffled);
      } catch (error) {
        console.error(error);
      }
    };

    fetchStartups();
  }, []);

  useEffect(() => {
    if (startups.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % startups.length);
    }, 9000);

    return () => clearInterval(interval);
  }, [startups]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name")?.toString() || "",
      description: formData.get("description")?.toString() || "",
      url: formData.get("url")?.toString() || "",
      twitter: formData.get("twitter")?.toString() || "",
      linkedin: formData.get("linkedin")?.toString() || "",
    };

    if (!data.name || !data.description || !data.url) {
      setStatus("error");
      setError("Please fill all required fields.");
      return;
    }

    try {
      const res = await fetch("/api/startup/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Something went wrong");
      }

      const { id } = await res.json();
      setStatus("success");
      setTimeout(() => router.push(`/startup/${id}`), 1200);
    } catch (err: any) {
      setStatus("error");
      setError(err.message);
    }
  };
  const startup = startups[currentIndex];

  return (
    <div className="grid grid-cols-2 rounded-md items-center justify-center h-[50dvh]">
      <section className="rounded-tl-lg rounded-bl-lg bg-violet-900 h-full p-5">
        <AnimatePresence mode="wait">
          {startup ? (
            <motion.div
              key={startup.id}
              className="flex flex-col items-center justify-between h-full text-center p-6 rounded-2xl bg-neutral-900/60 backdrop-blur-sm border border-white/10 shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-1 flex-col items-center justify-center">
                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.img
                    src={startup.image}
                    alt={startup.name}
                    width={32}
                    height={32}
                    className="object-cover"
                    whileHover={{ rotate: 2 }}
                    transition={{ type: "spring", stiffness: 150 }}
                  />
                  <motion.h5
                    className="text-2xl font-semibold text-white tracking-tight"
                    whileHover={{ color: "#a3e635" }}
                  >
                    {startup.name}
                  </motion.h5>
                </motion.div>

                <motion.p
                  className="text-sm mt-5 text-stone-300 max-w-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {startup.description}
                </motion.p>
              </div>

              <motion.div
                className="flex items-center justify-center gap-4 mt-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <motion.div
                  key={startup.user.id}
                  className="flex gap-2 items-center text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.img
                    src={startup.user.image || "/user-placeholder.png"}
                    alt={startup.user.name}
                    width={50}
                    height={50}
                    className="w-12 h-12 rounded-full border border-white/10 object-cover"
                    whileHover={{ rotate: 2 }}
                    transition={{ type: "spring", stiffness: 150 }}
                  />
                  <motion.span
                    className="text-sm text-white mt-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {startup.user.name}
                  </motion.span>
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-white opacity-70">
              <div className="loading"></div>
            </div>
          )}
        </AnimatePresence>
      </section>

      <section className="bg-stone-800 rounded-tr-lg rounded-br-lg p-5">
        <div>
          <FoundlyLink />
          <h1 className="mt-5 text-xl font-medium text-white">
            Publish your startup
          </h1>
          <p className="text-sm">You&apos;re a step closer to get success!</p>
        </div>
        <form className="mt-10 flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col">
            <label htmlFor="name" className="text-sm text-white mb-1">
              Startup name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g Foundly"
              className="input w-full rounded-lg"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="description" className="text-sm text-white mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Write a short description of your startup"
              rows={4}
              className="textarea w-full resize-none rounded-lg"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="url" className="text-sm text-white mb-1">
              Web URL
            </label>
            <label className="input w-full rounded-lg">
              <span className="label">https://</span>
              <input
                type="text"
                placeholder="URL"
                id="url"
                name="url"
                required
              />
            </label>
          </div>

          <div>
            <label className="text-sm text-white mb-1">
              Social links of Startup{" "}
              <span className="text-stone-500">(optional)</span>
            </label>
            <div className="flex items-center gap-3">
              <label className="input w-full rounded-lg">
                <span className="label">x.com/</span>
                <input type="text" placeholder="profile" name="twitter" />
              </label>
              <label className="input w-full rounded-lg">
                <span className="label">linkedin.com/in/</span>
                <input type="text" placeholder="profile" name="linkedin" />
              </label>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && (
            <p className="text-green-500 text-sm">
              Startup created successfully!
            </p>
          )}

          <Button type="submit" status={status}>
            {status === "loading"
              ? "Publishing..."
              : status === "success"
              ? "Published!"
              : "Publish Startup"}
          </Button>
        </form>
      </section>
    </div>
  );
}
