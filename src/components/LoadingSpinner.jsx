import React from 'react';

const LoadingSpinner = () => (
    <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-accent-gold border-t-transparent rounded-full animate-spin" />
    </div>
);

export default LoadingSpinner;
