

'use client';

import React, { useEffect, useState } from 'react';
import { RocketCard } from '../../components/RocketCard';

type Rocket = Record<string, unknown>;

const ExplorerPage: React.FC = () => {
  const [rockets, setRockets] = useState<Rocket[]>([]);
  const [filteredRockets, setFilteredRockets] = useState<Rocket[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/rockets.json')
      .then(response => response.json())
      .then(data => {
        setRockets(data);
        setFilteredRockets(data);
      });
  }, []);

  useEffect(() => {
    const query = searchQuery.toLowerCase();
    const results = rockets.filter(rocket =>
      (rocket.Rocket as string)?.toLowerCase().includes(query) ||
      (rocket.Company as string)?.toLowerCase().includes(query)
    );
    setFilteredRockets(results);

    // Update URL with search query
    window.history.replaceState(null, '', `?q=${encodeURIComponent(query)}`);
  }, [searchQuery, rockets]);

  useEffect(() => {
    // Get search query from URL
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q') || '';
    setSearchQuery(query);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Rocket Explorer</h1>
      <input
        type="text"
        placeholder="Search rockets..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        className="w-full p-2 border rounded mb-6"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredRockets.length > 0 ? (
          filteredRockets.map((rocket, index) => (
            <RocketCard key={index} rocket={rocket} />
          ))
        ) : (
          <p>No results found</p>
        )}
      </div>
    </div>
  );
};

export default ExplorerPage;

