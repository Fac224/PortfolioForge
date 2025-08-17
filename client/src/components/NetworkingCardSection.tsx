import React from 'react';
import NetworkingCard from './NetworkingCard';

const NetworkingCardSection: React.FC = () => {
  return (
    <section id="networking-card" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <NetworkingCard />
        </div>
      </div>
    </section>
  );
};

export default NetworkingCardSection;