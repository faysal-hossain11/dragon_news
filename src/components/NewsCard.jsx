import React from "react";
import { FaStar, FaRegEye, FaShareAlt } from "react-icons/fa";

const NewsCard = ({ news }) => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md overflow-hidden border">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center space-x-3">
          <img
            src={news?.author?.img}
            alt={news?.author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              {news?.author?.name}
            </h3>
            <p className="text-xs text-gray-500">
              {new Date(news?.author?.published_date).toISOString().split("T")[0]}
            </p>
          </div>
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          <FaShareAlt />
        </button>
      </div>

      {/* Title */}
      <div className="px-4 mt-3">
        <h2 className="text-lg font-bold text-gray-900 leading-snug">
          {news?.title}
        </h2>
      </div>

      {/* Image */}
      <div className="px-4 mt-3">
        <img
          src={news?.image_url}
          alt={news?.title}
          className="w-full h-48 object-cover rounded-lg"
        />
      </div>

      {/* Description */}
      <div className="px-4 mt-3">
        <p className="text-sm text-gray-600 line-clamp-4">
          {news?.details?.slice(0, 220)}...
        </p>
        <button className="text-red-500 text-sm font-semibold mt-1 hover:underline">
          Read More
        </button>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t mt-3 text-gray-600 text-sm">
        <div className="flex items-center space-x-1 text-orange-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar
              key={i}
              className={i < news?.rating?.number ? "fill-orange-400" : "fill-gray-300"}
            />
          ))}
          <span className="ml-1 text-gray-700">{news?.rating?.number.toFixed(1)}</span>
        </div>

        <div className="flex items-center space-x-1">
          <FaRegEye />
          <span>{news?.total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
