'use client'

import { useState } from "react";

export default function CreatePostPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [isListing, setIsListing] = useState(false);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [location, setLocation] = useState("");
  const [condition, setCondition] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const postData = {
      title,
      description,
      image,
      isListing,
      ...(isListing && { size, color, price, brand, model, location, condition }),
    };

    console.log("Submitted post:", postData);
    alert("Post submitted (dummy)!");

    // Reset form
    setTitle("");
    setDescription("");
    setImage(null);
    setIsListing(false);
    setSize("");
    setColor("");
    setPrice("");
    setBrand("");
    setModel("");
    setLocation("");
    setCondition("");
  };

  return (
    <div className="max-w-2xl mx-auto my-6 px-2">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">Create Post / Listing</h2>

      <form onSubmit={handleSubmit} className="bg-black border border-grey rounded-md p-6 space-y-4">
        {/* Title */}
        <div>
          <label className="block text-white font-semibold mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
            placeholder="Post title"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-white font-semibold mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
            placeholder="Describe your item..."
            required
          />
        </div>

        {/* Image */}
        <div>
          <label className="block text-white font-semibold mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
            className="w-full text-white"
          />
        </div>

        {/* Toggle: Listing or Regular Post */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={isListing}
            onChange={(e) => setIsListing(e.target.checked)}
            className="w-4 h-4 accent-red"
          />
          <span className="text-white font-semibold">This is a listing</span>
        </div>

        {/* Listing Details */}
        {isListing && (
          <div className="space-y-3">
            <div>
              <label className="block text-white font-semibold mb-1">Size</label>
              <input
                type="text"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
                placeholder="e.g., 10, M, L"
                required={isListing}
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-1">Color</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
                placeholder="e.g., Red/White/Black"
                required={isListing}
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-1">Price ($)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
                placeholder="Enter price"
                required={isListing}
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-1">Brand</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
                placeholder="e.g., Nike, Supreme"
                required={isListing}
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-1">Model</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
                placeholder="Model name"
                required={isListing}
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
                placeholder="City, State or Country"
                required={isListing}
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full p-2 rounded border border-grey bg-black text-white focus:outline-none focus:border-red"
                required={isListing}
              >
                <option value="">Select condition</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Used">Used</option>
                <option value="For Parts">For Parts</option>
              </select>
            </div>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="bg-red text-white px-6 py-2 rounded font-bold hover:bg-white hover:text-red transition"
        >
          Submit Post
        </button>
      </form>
    </div>
  );
}
