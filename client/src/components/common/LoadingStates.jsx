import React from 'react';

// Page Loading Skeleton
export const PageSkeleton = () => (
  <div className="animate-pulse p-4 lg:p-8">
    <div className="h-8 bg-gray-200 rounded-lg w-1/3 mb-6"></div>
    <div className="space-y-4">
      <div className="h-32 bg-gray-200 rounded-2xl"></div>
      <div className="h-24 bg-gray-200 rounded-2xl"></div>
      <div className="h-24 bg-gray-200 rounded-2xl"></div>
    </div>
  </div>
);

// Card Skeleton
export const CardSkeleton = ({ count = 3 }) => (
  <div className="grid gap-4 md:grid-cols-3">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="animate-pulse bg-white rounded-2xl p-6 border border-gray-100">
        <div className="w-12 h-12 bg-gray-200 rounded-xl mb-4"></div>
        <div className="h-5 bg-gray-200 rounded w-2/3 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
      </div>
    ))}
  </div>
);

// Chat Message Skeleton
export const MessageSkeleton = ({ isUser = false }) => (
  <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
    <div className={`animate-pulse max-w-[60%] px-4 py-3 rounded-2xl ${
      isUser ? 'bg-primary-200' : 'bg-gray-200'
    }`}>
      <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-24"></div>
    </div>
  </div>
);

// Profile Skeleton
export const ProfileSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-gray-300 h-48 w-full"></div>
    <div className="p-6 -mt-12">
      <div className="w-24 h-24 bg-gray-200 rounded-2xl mb-4"></div>
      <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
    </div>
  </div>
);

// Inline Loading Spinner
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-10 h-10 border-3'
  };

  return (
    <div className={`${sizes[size]} border-gray-300 border-t-primary-600 rounded-full animate-spin ${className}`}></div>
  );
};

// Full Page Loader
export const FullPageLoader = ({ message = 'लोड हो रहा है...' }) => (
  <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
    <Spinner size="lg" />
    <p className="text-gray-500 text-sm">{message}</p>
  </div>
);

// Button Loading State
export const ButtonLoader = () => (
  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
);

export default {
  PageSkeleton,
  CardSkeleton,
  MessageSkeleton,
  ProfileSkeleton,
  Spinner,
  FullPageLoader,
  ButtonLoader
};
