import React from 'react'

const Loading = () => {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center">
      {/* Spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-gray-700"></div>
        <div className="absolute inset-0 rounded-full border-4 border-white border-t-transparent animate-spin"></div>
      </div>

      {/* Text */}
      <h2 className="mt-6 text-white text-xl font-semibold tracking-wide">
        Loading...
      </h2>

      <p className="mt-2 text-gray-400 text-sm">
        Please wait a moment
      </p>
    </div>
  );
};

export default Loading;