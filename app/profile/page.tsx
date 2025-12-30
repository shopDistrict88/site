'use client'

import { useState } from "react";

interface Profile {
  username: string;
  location: string;
  email: string;
  showEmail: boolean;

  verifiedSeller: boolean;
  badges: string[];

  bio: string;
  messageToWorld: string;
  hopesAndDreams: string;

  favoriteShoe: string;
  favoriteClothing: string;

  listings: number;
  sold: number;
  rating: number;
}

export default function ProfilePage() {
  const [editMode, setEditMode] = useState(false);

  const [profile, setProfile] = useState<Profile>({
    username: "DistrictUser",
    location: "Raleigh, NC",
    email: "districtuser@email.com",
    showEmail: true,

    verifiedSeller: true,
    badges: ["OG Member", "Top Seller"],

    bio: "Sneaker enthusiast. Builder. Culture first.",
    messageToWorld: "Build something that matters.",
    hopesAndDreams: "Create brands that outlive trends.",

    favoriteShoe: "Air Jordan 1",
    favoriteClothing: "Vintage Nike hoodie",

    listings: 12,
    sold: 47,
    rating: 4.9,
  });

  const handleChange = (field: keyof Profile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-3xl mx-auto my-8 px-4 text-white">

      {/* HEADER */}
      <div className="flex items-center gap-6 mb-8">
        <div className="w-24 h-24 rounded-full bg-grey flex items-center justify-center text-black text-3xl font-bold">
          {profile.username[0]}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold">{profile.username}</h1>

            {profile.verifiedSeller && (
              <span className="bg-red px-3 py-1 rounded text-sm font-bold">
                ✔ Verified Seller
              </span>
            )}
          </div>

          <p className="text-grey mt-1">{profile.location}</p>

          {profile.showEmail && (
            <p className="text-grey text-sm mt-1">📧 {profile.email}</p>
          )}
        </div>

        <button
          onClick={() => setEditMode(!editMode)}
          className="border border-grey px-4 py-2 rounded hover:bg-grey hover:text-black transition"
        >
          {editMode ? "Save" : "Edit"}
        </button>
      </div>

      {/* BADGES */}
      <div className="flex gap-2 flex-wrap mb-6">
        {profile.badges.map((badge, i) => (
          <span key={i} className="border border-grey px-3 py-1 rounded text-sm">
            {badge}
          </span>
        ))}
      </div>

      {/* BIO */}
      <Section title="Bio">
        {editMode ? (
          <textarea
            className="input"
            value={profile.bio}
            onChange={e => handleChange("bio", e.target.value)}
          />
        ) : (
          <p className="text-grey">{profile.bio}</p>
        )}
      </Section>

      {/* MESSAGE TO WORLD */}
      <Section title="Quick Message to the World">
        {editMode ? (
          <input
            className="input"
            value={profile.messageToWorld}
            onChange={e => handleChange("messageToWorld", e.target.value)}
          />
        ) : (
          <p className="italic text-grey">“{profile.messageToWorld}”</p>
        )}
      </Section>

      {/* HOPES */}
      <Section title="Hopes & Dreams">
        {editMode ? (
          <textarea
            className="input"
            value={profile.hopesAndDreams}
            onChange={e => handleChange("hopesAndDreams", e.target.value)}
          />
        ) : (
          <p className="text-grey">{profile.hopesAndDreams}</p>
        )}
      </Section>

      {/* STYLE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Section title="Favorite Sneaker">
          {editMode ? (
            <input
              className="input"
              value={profile.favoriteShoe}
              onChange={e => handleChange("favoriteShoe", e.target.value)}
            />
          ) : (
            <p className="text-grey">{profile.favoriteShoe}</p>
          )}
        </Section>

        <Section title="Favorite Clothing Piece">
          {editMode ? (
            <input
              className="input"
              value={profile.favoriteClothing}
              onChange={e => handleChange("favoriteClothing", e.target.value)}
            />
          ) : (
            <p className="text-grey">{profile.favoriteClothing}</p>
          )}
        </Section>
      </div>

      {/* MARKETPLACE STATS */}
      <Section title="Marketplace Credibility">
        <div className="flex gap-6 text-grey">
          <span>Listings: <b className="text-white">{profile.listings}</b></span>
          <span>Sold: <b className="text-white">{profile.sold}</b></span>
          <span>Rating: <b className="text-white">{profile.rating}★</b></span>
        </div>
      </Section>

      {/* CONNECT */}
      <Section title="Connect">
        <button className="bg-red px-6 py-2 rounded font-bold hover:bg-white hover:text-red transition">
          Message
        </button>

        {editMode && (
          <label className="flex items-center gap-2 mt-4 text-grey">
            <input
              type="checkbox"
              checked={profile.showEmail}
              onChange={e => handleChange("showEmail", e.target.checked)}
            />
            Display email publicly
          </label>
        )}
      </Section>

      <div className="mb-20"></div>
    </div>
  );
}

/* ---------- REUSABLE SECTION ---------- */

function Section({ title, children }: { title: string; children: any }) {
  return (
    <div className="bg-black border border-grey rounded-lg p-5 mb-5">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      {children}
    </div>
  );
}
