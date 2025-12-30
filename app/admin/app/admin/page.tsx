'use client'

import { useState, useEffect } from "react";
import { ADMIN_EMAILS } from "@/lib/admin";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  username: string;
  email: string;
  verifiedSeller: boolean;
  badges: string[];
}

export default function AdminPage() {
  const router = useRouter();

  // 🔴 TEMP — replace with real auth later
  const currentUserEmail = "youremail@district88.com";

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      username: "DistrictUser",
      email: "districtuser@email.com",
      verifiedSeller: false,
      badges: [],
    },
    {
      id: 2,
      username: "SneakerKing",
      email: "sneakerking@email.com",
      verifiedSeller: true,
      badges: ["Top Seller"],
    },
  ]);

  useEffect(() => {
    if (!ADMIN_EMAILS.includes(currentUserEmail)) {
      router.push("/");
    }
  }, []);

  const toggleVerification = (id: number) => {
    setUsers(users.map(u =>
      u.id === id ? { ...u, verifiedSeller: !u.verifiedSeller } : u
    ));
  };

  const addBadge = (id: number, badge: string) => {
    setUsers(users.map(u =>
      u.id === id ? { ...u, badges: [...u.badges, badge] } : u
    ));
  };

  return (
    <div className="max-w-5xl mx-auto my-8 px-4 text-white">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <div className="space-y-4">
        {users.map(user => (
          <div
            key={user.id}
            className="border border-grey rounded-lg p-4 bg-black"
          >
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-bold">{user.username}</h2>
                <p className="text-grey text-sm">{user.email}</p>

                <div className="flex gap-2 mt-2 flex-wrap">
                  {user.badges.map((b, i) => (
                    <span key={i} className="border px-2 py-1 rounded text-xs">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => toggleVerification(user.id)}
                  className={`px-4 py-2 rounded font-bold ${
                    user.verifiedSeller
                      ? "bg-grey text-black"
                      : "bg-red text-white"
                  }`}
                >
                  {user.verifiedSeller ? "Unverify" : "Verify Seller"}
                </button>

                <button
                  onClick={() => addBadge(user.id, "Verified OG")}
                  className="border border-grey px-4 py-2 rounded hover:bg-grey hover:text-black transition"
                >
                  + Badge
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
