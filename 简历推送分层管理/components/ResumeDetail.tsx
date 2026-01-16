import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle, MoreHorizontal, XCircle, Eye, Hexagon, X, MessageSquare } from 'lucide-react';
import { Candidate } from '../types';
import { RadarChart } from './RadarChart';

interface ResumeDetailProps {
  candidate: Candidate;
  onBack: () => void;
}

export const ResumeDetail: React.FC<ResumeDetailProps> = ({ candidate, onBack }) => {
  const analysis = candidate.analysis;
  const [isRejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  if (!analysis) {
    return (
      <div className="min-h-screen bg-[#0f0f11] text-white p-6 flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">该候选人暂无详细分析数据</p>
        <button onClick={onBack} className="text-[#dcb178] border border-[#dcb178] px-4 py-2 rounded">
          返回列表
        </button>
      </div>
    );
  }

  const handleQuickTag = (tag: string) => {
    setRejectReason(prev => prev ? `${prev} ${tag}` : tag);
  };

  const submitReject = () => {
    // In a real app, this would call an API
    console.log(`Rejected candidate ${candidate.id} for reason: ${rejectReason}`);
    setRejectModalOpen(false);
    onBack();
  };

  const handleInterview = () => {
    // In a real app, this would update status
    console.log(`Interview scheduled for ${candidate.id}`);
    onBack();
  };

  return (
    <div className="min-h-screen bg-[#0f0f11] text-white pb-28 animate-in slide-in-from-right duration-300 font-sans relative">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#0f0f11]/95 backdrop-blur-sm border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-1 -ml-1 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={22} />
            </button>
            <h1 className="text-[17px] font-medium text-gray-100">简历详情</h1>
        </div>
        {/* View Original Button moved to top right */}
        <button className="flex items-center gap-1.5 text-gray-300 bg-[#1c1c1e] hover:bg-[#2c2c2e] px-3 py-1.5 rounded-full border border-white/10 transition-colors text-xs font-medium active:scale-95">
            <Eye size={14} />
            <span>原文</span>
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Basic Info Card */}
        <div className="bg-[#1c1c1e] rounded-2xl p-5 border border-white/5 shadow-xl relative overflow-hidden">
           {/* Background decorative blob */}
           <div className="absolute top-0 right-0 w-32 h-32 bg-[#dcb178] opacity-[0.03] blur-3xl rounded-full pointer-events-none"></div>

           <div className="flex justify-between items-start relative z-10">
             <div className="flex gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-700 border border-white/10 shadow-inner">
                    <img src={candidate.avatarUrl} alt={candidate.name} className="w-full h-full object-cover" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-white mb-0.5">{candidate.name}</h2>
                    <p className="text-[#dcb178] text-[13px] font-medium mb-1">{candidate.jobTitle}</p>
                    <div className="flex items-center gap-2 text-[11px] text-gray-500">
                        <span>{candidate.age}</span>
                        <span className="w-0.5 h-2 bg-gray-700"></span>
                        <span>{candidate.education}</span>
                        <span className="w-0.5 h-2 bg-gray-700"></span>
                        <span>{candidate.experience}</span>
                    </div>
                </div>
             </div>
             <div className="text-right">
                <div className="text-2xl font-bold text-[#dcb178] leading-none">{candidate.matchRate}<span className="text-xs font-normal opacity-70">%</span></div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">匹配度</div>
             </div>
           </div>
        </div>

        {/* Highlights & Positive Keywords */}
        <div className="bg-[#1c1c1e] rounded-2xl p-5 border border-white/5">
            <h3 className="flex items-center gap-2 text-[#dcb178] font-bold mb-4 text-[15px]">
                <CheckCircle2 size={18} /> 亮点分析
            </h3>
            
            {/* Positive Keywords Tags */}
            {analysis.keywords.positive.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                    {analysis.keywords.positive.map((k, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-[#1c3829] border border-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-1.5">
                            <CheckCircle2 size={12} />
                            {k}
                        </span>
                    ))}
                </div>
            )}

            <ul className="space-y-3">
                {analysis.highlights.map((item, i) => (
                    <li key={i} className="flex gap-3 text-[13px] text-gray-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-[#dcb178] rounded-full mt-[6px] flex-shrink-0 opacity-60"></span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>

        {/* Risks & Negative Keywords */}
        {(analysis.keywords.negative.length > 0 || analysis.risks.length > 0) && (
            <div className="bg-[#1c1c1e] rounded-2xl p-5 border border-white/5">
                <h3 className="flex items-center gap-2 text-red-400 font-bold mb-4 text-[15px]">
                    <AlertCircle size={18} /> 风险提示
                </h3>

                {/* Negative Keywords Tags */}
                {analysis.keywords.negative.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                        {analysis.keywords.negative.map((k, i) => (
                            <span key={i} className="px-2.5 py-1 rounded-md bg-[#381a1a] border border-red-500/20 text-red-400 text-xs font-medium flex items-center gap-1.5">
                                <XCircle size={12} />
                                {k}
                            </span>
                        ))}
                    </div>
                )}

                <ul className="space-y-3">
                    {analysis.risks.map((item, i) => (
                        <li key={i} className="flex gap-3 text-[13px] text-gray-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-[6px] flex-shrink-0 opacity-60"></span>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        )}

        {/* Evaluation */}
        <div className="bg-gradient-to-br from-[#232325] to-[#1c1c1e] rounded-2xl p-5 border border-white/5 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#dcb178] to-transparent opacity-50"></div>
             <h3 className="font-bold text-gray-100 mb-2 text-[15px]">综合评价</h3>
             <p className="text-[13px] text-gray-300 leading-relaxed text-justify">
                 {analysis.evaluation}
             </p>
        </div>

        {/* Radar Chart Section */}
        <div className="bg-[#1c1c1e] rounded-2xl p-5 border border-white/5">
            <h3 className="flex items-center gap-2 text-gray-100 font-bold mb-2 text-[15px]">
                <Hexagon size={18} className="text-[#dcb178]" /> 能力模型
            </h3>
            <div className="flex justify-center -mt-2">
                <RadarChart data={analysis.radarData} size={200} />
            </div>
        </div>

        {/* Extracted Content */}
        <div className="pt-2">
            <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">简历原文提取</h3>
            </div>
            <div className="bg-[#161618] rounded-2xl p-4 border border-white/5 text-[11px] text-gray-400 leading-loose whitespace-pre-wrap font-mono">
                {analysis.extractedContent.trim()}
            </div>
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#0f0f11]/80 backdrop-blur-md border-t border-white/5 z-50 flex gap-3">
        <button 
            onClick={() => setRejectModalOpen(true)}
            className="flex-1 bg-[#2c2c2e] hover:bg-[#363639] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-[0.98] border border-white/5"
        >
           <XCircle size={18} className="text-gray-400" />
           <span>淘汰</span>
        </button>
        <button 
            onClick={handleInterview}
            className="flex-1 bg-[#dcb178] hover:bg-[#cfa56d] text-black font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-[0.98] shadow-lg shadow-[#dcb178]/10"
        >
           <MessageSquare size={18} className="text-black/80" />
           <span>约面试</span>
        </button>
      </div>

      {/* Reject Modal */}
      {isRejectModalOpen && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-200">
            <div className="bg-[#1c1c1e] w-full max-w-sm rounded-2xl border border-white/10 shadow-2xl overflow-hidden scale-100 animate-in zoom-in-95 duration-200">
                <div className="p-5 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-white font-bold text-base">填写淘汰原因</h3>
                    <button onClick={() => setRejectModalOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-5">
                    <textarea 
                        className="w-full bg-[#0f0f11] border border-white/10 rounded-xl p-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#dcb178]/50 min-h-[120px] resize-none"
                        placeholder="请输入原因..."
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        autoFocus
                    ></textarea>
                    
                    {/* Quick Tags */}
                    <div className="flex flex-wrap gap-2 mt-3">
                        {['经验不匹配', '学历不符', '薪资期望过高', '稳定性不足', '沟通能力弱'].map(tag => (
                            <button 
                                key={tag}
                                onClick={() => handleQuickTag(tag)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#2c2c2e] text-xs text-gray-400 border border-white/5 hover:bg-[#363639] hover:text-gray-200 transition-colors"
                            >
                                {tag}
                            </button>
                        ))}
                    </div>

                    <button 
                        onClick={submitReject}
                        disabled={!rejectReason.trim()}
                        className={`w-full mt-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                            rejectReason.trim() 
                            ? 'bg-[#dcb178] text-black hover:bg-[#cfa56d] shadow-lg shadow-[#dcb178]/10' 
                            : 'bg-[#2c2c2e] text-gray-500 cursor-not-allowed'
                        }`}
                    >
                        确认淘汰
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
