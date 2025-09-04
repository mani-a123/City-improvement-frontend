import React, { useState } from 'react';

function IssueCard({ issue, onVote }) {
  const [hover, setHover] = useState(false);

  const handleVote = async () => {
    try {
      await onVote(issue.id);
    } catch (error) {
      alert(`Error voting: ${error.message}`);
    }
  };

  return (
    <div
      className="
        border border-[#5C4D7D] rounded-lg p-6 mb-4
        bg-[#2B2653] text-[#D8CCE4]
        shadow-[0_4px_10px_rgba(140,121,255,0.2)]
      "
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="m-0 text-[#B399D4]">{issue.title}</h3>
        <span className="font-bold text-lg text-[#8C79FF]">Votes: {issue.votes}</span>
      </div>

      <p className="text-[#C5B8E1]">{issue.description}</p>

      <div className="flex justify-between items-center mt-6">
        <span className="italic text-[#9C8DD9]">Category: {issue.category}</span>
        <button
          onClick={handleVote}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={`
            px-4 py-2 rounded-md font-semibold text-white
            transition-colors duration-300
            ${hover ? 'bg-[#6A52FF]' : 'bg-[#8C79FF]'}
            cursor-pointer border-none
          `}
        >
          Vote Up
        </button>
      </div>
    </div>
  );
}

export default IssueCard;
