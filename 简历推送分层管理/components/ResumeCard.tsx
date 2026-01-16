import React from 'react';
import { MoreHorizontal, AlertTriangle, Flame } from 'lucide-react';
import { Candidate } from '../types';

interface ResumeCardProps {
  candidate: Candidate;
  onClick?: () => void;
}

export const ResumeCard: React.FC<ResumeCardProps> = ({ candidate, onClick }) => {
  const isHigh = candidate.priority === 'HIGH';
  const isLow = candidate.priority === 'LOW';
  
  // Card Background Styles
  const cardBgClass = isHigh
    ? 'bg-gradient-to-br from-[#2a2216] to-[#1c1c1e] border-l-[3px] border-l-[#dcb178] border-t border-r border-b border-white/5'
    : isLow
    ? 'bg-[#141415] opacity-80 border border-white/5'
    : 'bg-[#1c1c1e] border border-white/5'; // Normal

  // Match Badge Styles
  const renderMatchBadge = () => {
    if (isHigh) {
      return (
        <div className="flex items-center gap-1 text-[#dcb178] text-xs font-bold bg-[#3e3221] px-2 py-0.5 rounded-md border border-[#dcb178]/20">
          <Flame size={12} fill="#dcb178" />
          <span>匹配度 {candidate.matchRate}%</span>
        </div>
      );
    }
    if (isLow) {
        return (
          <div className="flex items-center gap-1 text-gray-500 text-xs font-medium bg-[#2a2a2c] px-2 py-0.5 rounded-md">
            <AlertTriangle size={12} />
            <span>意向不符</span>
          </div>
        )
    }
    return (
      <div className="flex items-center gap-1 text-gray-400 text-xs font-medium bg-[#2c2c2e] px-2 py-0.5 rounded-md">
         <span>匹配度 {candidate.matchRate}%</span>
      </div>
    );
  };

  // Render Tags
  const renderTags = () => {
    // Basic Info Row: Exp | Education etc.
    const basicInfos = [candidate.experience, candidate.education].filter(Boolean);
    
    // Custom Tags
    const tags = candidate.tags || [];

    // Low Priority Reasons
    const lowPriorityReasons = candidate.lowPriorityReasons || [];

    return (
      <div className="flex flex-col gap-2 mt-2">
        {/* Info Row */}
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-gray-400">
           {basicInfos.map((info, idx) => (
             <React.Fragment key={idx}>
                <span className={isHigh ? 'text-gray-300' : ''}>{info}</span>
                {idx < basicInfos.length - 1 && <span className="w-[1px] h-3 bg-gray-700"></span>}
             </React.Fragment>
           ))}
        </div>

        {/* Tags Row */}
        <div className="flex flex-wrap gap-2">
            {isLow && lowPriorityReasons.length > 0 ? (
                lowPriorityReasons.map((reason, idx) => (
                    <span key={`reason-${idx}`} className="flex items-center gap-1 bg-[#2a2a2c] text-gray-500 text-[11px] px-2 py-1 rounded-[4px] border border-white/5">
                        <AlertTriangle size={10} />
                        {reason}
                    </span>
                ))
            ) : (
                tags.map((tag, index) => (
                    <span
                    key={index}
                    className={`${
                        isHigh 
                        ? 'bg-[#3e3221] text-[#e0c49a] border border-[#dcb178]/10' 
                        : 'bg-[#2c2c2e] text-gray-400 border border-white/5'
                    } text-[11px] px-2 py-1 rounded-[4px]`}
                    >
                    {tag}
                    </span>
                ))
            )}
        </div>
      </div>
    );
  };

  return (
    <div 
        onClick={onClick}
        className={`p-4 rounded-xl mb-3 shadow-sm relative overflow-hidden ${cardBgClass} active:scale-[0.99] transition-transform cursor-pointer`}
    >
      {/* Glow effect for high priority */}
      {isHigh && (
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#dcb178] opacity-[0.03] blur-2xl rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      )}

      {/* Header Row: Job Title + More */}
      <div className="flex justify-between items-center mb-3">
          <h3 className={`font-bold text-[15px] ${isHigh ? 'text-[#ffeed0]' : isLow ? 'text-gray-400' : 'text-gray-100'}`}>
            {candidate.jobTitle}
          </h3>
          <button className="text-gray-500 p-1 -mr-2 hover:text-gray-300" onClick={(e) => e.stopPropagation()}>
            <MoreHorizontal size={20} />
          </button>
      </div>

      {/* Main Content: Avatar + Name + Info */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0 bg-gray-700 border border-white/10">
            <img
                src={candidate.avatarUrl}
                alt={candidate.name}
                className={`w-full h-full object-cover ${isLow ? 'grayscale' : ''}`}
            />
            </div>
            <div>
                <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-[16px] font-bold ${isHigh ? 'text-[#ffeed0]' : isLow ? 'text-gray-500' : 'text-gray-200'}`}>
                        {candidate.name}
                    </span>
                    {renderMatchBadge()}
                </div>
                {/* Subtitle location/age */}
                <div className="text-xs text-gray-500 flex items-center gap-2">
                   <span>{candidate.location}</span>
                   <span className="w-[1px] h-2 bg-gray-700"></span>
                   <span>{candidate.age}</span>
                </div>
            </div>
        </div>
      </div>

      {/* Body Content (Exp/Edu + Tags) */}
      <div className="pl-[56px] -mt-1">
         {renderTags()}
      </div>
    </div>
  );
};
