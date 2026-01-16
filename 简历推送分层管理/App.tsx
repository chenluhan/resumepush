import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { ResumeStatus, TabType, SecondaryFilterType, Candidate } from './types';
import { MOCK_CANDIDATES } from './constants';
import { ResumeCard } from './components/ResumeCard';
import { NavBar } from './components/NavBar';
import { ResumeDetail } from './components/ResumeDetail';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [secondaryFilter, setSecondaryFilter] = useState<SecondaryFilterType>('all');
  const [isLowPriorityExpanded, setIsLowPriorityExpanded] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  // Calculate top-level counts (Global stats)
  const topLevelCounts = useMemo(() => ({
    all: MOCK_CANDIDATES.length,
    pending: MOCK_CANDIDATES.filter(c => c.status === ResumeStatus.PENDING).length,
    processed: MOCK_CANDIDATES.filter(c => c.status !== ResumeStatus.PENDING).length
  }), []);

  // 1. First Level Filter (Tabs: All | Pending | Processed)
  const tabFilteredCandidates = useMemo(() => {
    switch (activeTab) {
      case 'pending':
        return MOCK_CANDIDATES.filter((c) => c.status === ResumeStatus.PENDING);
      case 'processed':
        return MOCK_CANDIDATES.filter((c) => c.status !== ResumeStatus.PENDING);
      case 'all':
      default:
        return MOCK_CANDIDATES;
    }
  }, [activeTab]);

  // Calculate counts for Secondary Filter based on the currently active tab
  const counts = useMemo(() => {
    return {
      all: tabFilteredCandidates.length,
      high: tabFilteredCandidates.filter(c => c.priority === 'HIGH').length,
      normal: tabFilteredCandidates.filter(c => c.priority === 'NORMAL').length,
      low: tabFilteredCandidates.filter(c => c.priority === 'LOW').length,
    };
  }, [tabFilteredCandidates]);

  // 2. Second Level Filter (High | Normal | Low) logic
  const displayGroups = useMemo(() => {
    const high = tabFilteredCandidates.filter(c => c.priority === 'HIGH');
    const normal = tabFilteredCandidates.filter(c => c.priority === 'NORMAL');
    const low = tabFilteredCandidates.filter(c => c.priority === 'LOW');

    if (secondaryFilter === 'high') return { main: high, low: [] };
    if (secondaryFilter === 'normal') return { main: normal, low: [] };
    if (secondaryFilter === 'low') return { main: low, low: [] };

    // secondaryFilter === 'all'
    return {
        main: [...high, ...normal], // High and Normal are always shown
        low: low // Low are separated to be collapsible
    };
  }, [tabFilteredCandidates, secondaryFilter]);

  // --- DETAIL VIEW RENDER ---
  if (selectedCandidate) {
    return <ResumeDetail candidate={selectedCandidate} onBack={() => setSelectedCandidate(null)} />;
  }

  // --- LIST VIEW RENDER ---
  return (
    <div className="min-h-screen bg-[#0f0f11] text-white font-sans selection:bg-gray-700">
      {/* Sticky Header Section */}
      <div className="sticky top-0 z-40 bg-[#0f0f11] border-b border-white/5 shadow-xl shadow-black/20">
        {/* Top Bar: Title and Search */}
        <div className="flex justify-between items-center px-4 py-3 pt-4">
          <h1 className="text-xl font-medium tracking-wide text-gray-100">历史简历</h1>
          <button className="p-2 -mr-2 text-gray-300 hover:text-white transition-colors">
            <Search size={22} />
          </button>
        </div>

        {/* Level 1 Tabs */}
        <div className="flex items-center text-[15px] px-2">
          {[
            { id: 'all', label: `全部(${topLevelCounts.all})` },
            { id: 'pending', label: `待处理(${topLevelCounts.pending})` },
            { id: 'processed', label: `已处理(${topLevelCounts.processed})` }
          ].map((tab) => (
             <button
                key={tab.id}
                onClick={() => {
                    setActiveTab(tab.id as TabType);
                    setSecondaryFilter('all'); // Reset secondary when changing tabs
                    setIsLowPriorityExpanded(false);
                }}
                className={`flex-1 pb-3 text-center relative transition-colors ${
                  activeTab === tab.id ? 'text-[#dcb178] font-bold' : 'text-gray-500 font-medium'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-[#dcb178] rounded-t-full"></span>
                )}
              </button>
          ))}
        </div>

        {/* Level 2 Filter Bar */}
        <div className="flex items-center gap-3 px-4 py-3 overflow-x-auto no-scrollbar">
            <button 
                onClick={() => setSecondaryFilter('all')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    secondaryFilter === 'all' 
                    ? 'bg-white text-black' 
                    : 'bg-[#1c1c1e] text-gray-400 border border-white/10'
                }`}
            >
                全部({counts.all})
            </button>
            <button 
                onClick={() => setSecondaryFilter('high')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                    secondaryFilter === 'high' 
                    ? 'bg-[#3e3221] text-[#dcb178] border border-[#dcb178]/50' 
                    : 'bg-[#1c1c1e] text-gray-400 border border-white/10'
                }`}
            >
                <span>🔥</span> 高优({counts.high})
            </button>
            <button 
                onClick={() => setSecondaryFilter('normal')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                    secondaryFilter === 'normal' 
                    ? 'bg-[#1c3829] text-emerald-400 border border-emerald-500/30' 
                    : 'bg-[#1c1c1e] text-gray-400 border border-white/10'
                }`}
            >
                <span>✅</span> 待看({counts.normal})
            </button>
            <button 
                onClick={() => setSecondaryFilter('low')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                    secondaryFilter === 'low' 
                    ? 'bg-[#2a2a2c] text-gray-300 border border-gray-500/30' 
                    : 'bg-[#1c1c1e] text-gray-400 border border-white/10'
                }`}
            >
                <span>⚠️</span> 低优({counts.low})
            </button>
        </div>
      </div>

      {/* Main Content List */}
      <div className="px-3 py-4 pb-24 min-h-[calc(100vh-140px)]">
        {/* Main List (High + Normal, or Filtered View) */}
        {displayGroups.main.length > 0 ? (
          displayGroups.main.map((candidate) => (
            <ResumeCard 
              key={candidate.id} 
              candidate={candidate} 
              onClick={() => setSelectedCandidate(candidate)}
            />
          ))
        ) : (
            secondaryFilter !== 'all' && displayGroups.low.length === 0 && (
                 <div className="flex flex-col items-center justify-center pt-20 text-gray-600">
                    <p>暂无符合条件的数据</p>
                 </div>
            )
        )}

        {/* Collapsible Low Priority Section */}
        {secondaryFilter === 'all' && displayGroups.low.length > 0 && (
            <div className="mt-4">
                <button 
                    onClick={() => setIsLowPriorityExpanded(!isLowPriorityExpanded)}
                    className="w-full bg-[#161618] border border-white/5 rounded-xl py-3 flex items-center justify-center gap-2 text-xs text-gray-500 hover:bg-[#1c1c1e] transition-colors mb-4"
                >
                    {isLowPriorityExpanded ? (
                        <>
                         <ChevronUp size={14} />
                         <span>收起低匹配度候选人</span>
                         <ChevronUp size={14} />
                        </>
                    ) : (
                        <>
                         <ChevronDown size={14} />
                         <span>还有 {displayGroups.low.length} 位匹配度较低的候选人，点击展开</span>
                         <ChevronDown size={14} />
                        </>
                    )}
                </button>

                {isLowPriorityExpanded && (
                    <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                        {displayGroups.low.map((candidate) => (
                             <ResumeCard 
                                key={candidate.id} 
                                candidate={candidate} 
                                onClick={() => setSelectedCandidate(candidate)}
                             />
                        ))}
                    </div>
                )}
            </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <NavBar />
    </div>
  );
};

export default App;
