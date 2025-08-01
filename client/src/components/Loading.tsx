import React from "react";

export const Loading: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
      <span className="ml-3 text-blue-600 text-sm font-medium">Loading...</span>
    </div>
  );
};
