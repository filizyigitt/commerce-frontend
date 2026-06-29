import { posts } from "../data/posts";
import PostCard from "./PostCard";

export default function FeaturedPosts() {
  return (
    <section className="bg-[#F6F6F6] py-24">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-14">
          <p className="text-[#23A6F0] text-xs font-semibold mb-2">
            Practice Advice
          </p>

          <h2 className="text-3xl font-bold text-[#252B42]">
            Featured Posts
          </h2>

          <p className="text-gray-500 text-sm max-w-md mx-auto mt-3">
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((item) => (
            <PostCard key={item.id} post={item} />
          ))}
        </div>

      </div>
    </section>
  );
}