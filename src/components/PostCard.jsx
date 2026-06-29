import { FaClock, FaCommentAlt, FaChevronRight } from "react-icons/fa";

export default function PostCard({ post }) {
  return (
    <div className="bg-white border border-gray-200 hover:shadow-md transition flex flex-col">

      {/* IMAGE */}
      <div className="relative">
        <img
          src={post.image}
          className="w-full h-[230px] object-cover"
        />

        {/* NEW BADGE (HER ZAMAN VAR) */}
        <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] px-2 py-[2px] font-bold tracking-wide">
          NEW
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col flex-1">

        {/* TAGS */}
        <div className="flex gap-3 text-xs mb-2">
          <span className="text-gray-400 hover:text-[#23A6F0] cursor-pointer transition">
            Google
          </span>
          <span className="text-gray-400 hover:text-[#23A6F0] cursor-pointer transition">
            Trending
          </span>
          <span className="text-gray-400 hover:text-[#23A6F0] cursor-pointer transition">
            New
          </span>
        </div>

        {/* TITLE */}
        <h3 className="font-semibold text-sm text-[#252B42] leading-snug mb-2">
          {post.title}
        </h3>

        {/* DESC */}
        <p className="text-gray-500 text-xs leading-relaxed mb-4">
          {post.description}
        </p>

        {/* META */}
        <div className="flex justify-between text-xs text-gray-400 mt-auto">

          <div className="flex items-center gap-2">
            <FaClock className="text-[#23A6F0]" />
            <span>{post.date}</span>
          </div>

          <div className="flex items-center gap-2">
            <FaCommentAlt className="text-[#2DC071]" />
            <span>{post.comments} comments</span>
          </div>

        </div>

        {/* LEARN MORE */}
        <button className="flex items-center gap-2 text-sm text-[#23A6F0] font-semibold mt-4 group">
          Learn More
          <FaChevronRight className="text-xs group-hover:translate-x-1 transition" />
        </button>

      </div>
    </div>
  );
}