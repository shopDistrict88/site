'use client'

import { useState } from "react";
import SquareCheckout from "@/components/SquareCheckout";

interface Post {
  id: number;
  username: string;
  title: string;
  description: string;
  image: string;
  time: string;
  isListing: boolean;
  size?: string;
  color?: string;
  price?: string;
  brand?: string;
  model?: string;
  location?: string;
  condition?: string;
}

export default function FeedPage() {
  const [filter, setFilter] = useState<'all' | 'listings' | 'social'>('all');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const posts: Post[] = [
    {
      id: 1,
      username: "sneakerhead88",
      title: "Air Jordan 1 Retro",
      description: "Classic sneaker in red/white/black. Limited edition.",
      image: "/images/aj1.jpg",
      time: "2h ago",
      isListing: true,
      size: "10",
      color: "Red/White/Black",
      price: "350",
      brand: "Nike",
      model: "AJ1 Retro High",
      location: "Raleigh, NC",
      condition: "Like New",
    },
    {
      id: 2,
      username: "streetwearfan",
      title: "Supreme Hoodie",
      description: "Streetwear essential for winter. Size L.",
      image: "/images/supreme-hoodie.jpg",
      time: "5h ago",
      isListing: false,
    },
    {
      id: 3,
      username: "luxurycollector",
      title: "Gucci Bag",
      description: "Designer luxury accessory. Rare colorway.",
      image: "/images/gucci-bag.jpg",
      time: "1d ago",
      isListing: true,
      size: "One Size",
      color: "Black",
      price: "1200",
      brand: "Gucci",
      model: "GG Marmont",
      location: "New York, NY",
      condition: "Like New",
    },
  ];

  const filteredPosts = posts.filter((post) => {
    if (filter === 'listings') return post.isListing;
    if (filter === 'social') return !post.isListing;
    return true;
  });

  return (
    <div className="max-w-2xl mx-auto my-6 space-y-4 px-2">
      <h2 className="text-3xl font-bold text-white text-center mb-4">Feed</h2>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-6 mb-4">
        <button
          className={`px-6 py-2 rounded font-semibold ${filter === 'all' ? 'bg-red text-white' : 'bg-grey text-black'}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`px-6 py-2 rounded font-semibold ${filter === 'listings' ? 'bg-red text-white' : 'bg-grey text-black'}`}
          onClick={() => setFilter('listings')}
        >
          Listings
        </button>
        <button
          className={`px-6 py-2 rounded font-semibold ${filter === 'social' ? 'bg-red text-white' : 'bg-grey text-black'}`}
          onClick={() => setFilter('social')}
        >
          Social
        </button>
      </div>

      {/* Posts */}
      {filteredPosts.map((post) => (
        <div
          key={post.id}
          className="bg-black border border-grey rounded-lg overflow-hidden shadow-md hover:shadow-lg transition"
        >
          {/* Post Header */}
          <div className="flex items-center justify-between p-3 border-b border-grey">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-grey flex items-center justify-center text-black font-bold">
                {post.username[0].toUpperCase()}
              </div>
              <span className="text-white font-semibold">{post.username}</span>
            </div>
            <span className="text-grey text-sm">{post.time}</span>
          </div>

          {/* Post Image */}
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 object-cover"
          />

          {/* Post Body */}
          <div className="p-3 space-y-2">
            <h3 className="text-xl font-bold text-white">{post.title}</h3>
            <p className="text-grey">{post.description}</p>

            {post.isListing && (
              <div className="bg-red bg-opacity-20 p-3 rounded space-y-2 text-white">
                <div>Price: ${post.price}</div>
                <div>Brand: {post.brand}</div>
                <div>Model: {post.model}</div>
                <div>Size: {post.size}</div>
                <div>Color: {post.color}</div>
                <div>Condition: {post.condition}</div>
                <div>Location: {post.location}</div>

                <button
                  className="mt-2 bg-red px-4 py-1 rounded font-bold text-white hover:bg-white hover:text-red transition"
                  onClick={() => setSelectedPost(post)}
                >
                  Buy / View Details
                </button>
              </div>
            )}
          </div>

          {/* Post Actions */}
          <div className="flex items-center justify-start p-3 border-t border-grey space-x-4">
            <button className="text-red font-bold hover:text-white">Like</button>
            <button className="text-grey hover:text-white">Comment</button>
            <button className="text-grey hover:text-white">Share</button>
          </div>
        </div>
      ))}

      {/* Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-black rounded-lg max-w-md w-full p-6 space-y-4 relative">
            <button
              className="absolute top-2 right-2 text-white text-xl font-bold"
              onClick={() => setSelectedPost(null)}
            >
              &times;
            </button>
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-64 object-cover rounded"
            />
            <h3 className="text-2xl font-bold text-white">{selectedPost.title}</h3>

            <div className="space-y-2 text-white">
              <div>Price: ${selectedPost.price}</div>
              <div>Brand: {selectedPost.brand}</div>
              <div>Model: {selectedPost.model}</div>
              <div>Size: {selectedPost.size}</div>
              <div>Color: {selectedPost.color}</div>
              <div>Condition: {selectedPost.condition}</div>
              <div>Location: {selectedPost.location}</div>
            </div>

            {/* Square Checkout */}
            {selectedPost.price && (
              <SquareCheckout
                price={parseFloat(selectedPost.price)}
                onPaymentSuccess={() => setSelectedPost(null)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
