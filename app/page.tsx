import React from 'react';
import StoriesTray from '../components/Stories/StoriesTray';
import Feed from '../components/Feed/Feed';

export default function Home() {
  return (
    <div className="flex flex-col w-full max-w-lg mx-auto">
      {/* Horizontal Stories Carousel Tray */}
      <StoriesTray />

      {/* Vertical Infinite Scrolling Feed */}
      <Feed />
    </div>
  );
}
