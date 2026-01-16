import React from 'react';
import { Briefcase, FileText, Calendar, User } from 'lucide-react';

export const NavBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#161618] border-t border-white/5 px-6 py-2 pb-5 z-50 flex justify-between items-center text-[10px]">
      <div className="flex flex-col items-center gap-1 text-gray-500">
        <Briefcase size={22} strokeWidth={1.5} />
        <span>职位</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-[#dcb178]">
        <FileText size={22} strokeWidth={1.5} fill="#dcb178" fillOpacity={0.2} />
        <span>简历</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-gray-500">
        <Calendar size={22} strokeWidth={1.5} />
        <span>面试</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-gray-500">
        <User size={22} strokeWidth={1.5} />
        <span>我的</span>
      </div>
    </div>
  );
};
