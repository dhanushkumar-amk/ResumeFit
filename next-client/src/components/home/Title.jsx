import React from 'react';

const Title = ({ title, description }) => {
  return (
    <div className="text-center mt-2 max-w-2xl mx-auto">
      <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#171614] tracking-tight">
        {title}
      </h2>
      <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default Title;
