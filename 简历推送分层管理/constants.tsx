import React from 'react';
import { ResumeStatus, Candidate, ResumeAnalysis } from './types';

// Helper to generate mock analysis for candidates that don't have specific data
const generateMockAnalysis = (name: string, job: string): ResumeAnalysis => ({
  keywords: {
    positive: ["经验丰富", "能力全面", "业绩突出"],
    negative: ["薪资期望略高", "居住地较远"],
    neutral: ["本科", "英语流利"]
  },
  highlights: [
    `在${job}领域拥有丰富经验，能够快速适应新环境。`,
    "过往绩效表现优异，具备较强的团队协作能力。",
    "具备良好的沟通技巧和问题解决能力。"
  ],
  risks: [
    "目前居住地距离公司较远，可能存在通勤风险。",
    "期望薪资略高于预算范围。"
  ],
  evaluation: `${name}是一位非常有潜力的${job}候选人。虽然存在少量风险点，但整体素质较高，建议安排面试进一步沟通。`,
  radarData: [80, 85, 90, 75, 80],
  extractedContent: `
# 个人简历 - ${name}

**基本信息**
姓名：${name}
求职意向：${job}
... (此处为系统自动提取的简历原始内容摘要) ...

**工作经历**
2020 - 至今 | 某知名企业 | ${job}
- 负责核心业务模块的运营与管理
- 带领团队完成年度KPI指标
- 优化业务流程，提升效率30%

**教育背景**
2016 - 2020 | 某大学 | 本科
  `
});

export const MOCK_CANDIDATES: Candidate[] = [
  // High Priority (Gold)
  {
    id: '1',
    jobTitle: '销售总监',
    name: '王小美',
    gender: '女',
    age: '28岁',
    location: '上海',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    tags: ['曾任职LV', '形象佳', '业绩TOP'],
    status: ResumeStatus.PENDING,
    matchRate: 95,
    priority: 'HIGH',
    experience: '3年经验',
    education: '本科',
    analysis: {
      keywords: {
        positive: ["奢侈品背景", "形象气质佳", "销冠"],
        negative: [],
        neutral: ["上海本地", "3年经验"]
      },
      highlights: [
        "曾任职于LV，具备高端奢侈品销售与管理经验。",
        "连续两年获得区域销售冠军，业绩能力极强。",
        "形象气质佳，非常符合品牌高端定位。"
      ],
      risks: [
        "目前薪资较高，期望涨幅较大。"
      ],
      evaluation: "王小美是难得的高匹配度人才，行业背景与能力均非常出色。建议作为核心候选人重点跟进，可适当放宽薪资预算。",
      radarData: [95, 90, 95, 85, 95],
      extractedContent: `
# 王小美 - 简历

**基本信息**
姓名：王小美  性别：女  年龄：28岁
学历：本科（上海戏剧学院）

**工作经历**
2021.05 - 至今 | Louis Vuitton | 高级客户经理
- 维护VIC客户，年销售额超2000万。
- 负责门店陈列及初级员工培训。

2019.07 - 2021.04 | Gucci | 销售顾问
- 入职半年即成为Top Sales。
      `
    }
  },
  {
    id: '1-2',
    jobTitle: '高级客户经理',
    name: '陈安妮',
    gender: '女',
    age: '29岁',
    location: '北京',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    tags: ['奢侈品经验', '英语流利', '高潜人才'],
    status: ResumeStatus.PENDING,
    matchRate: 92,
    priority: 'HIGH',
    experience: '5年经验',
    education: '硕士',
    analysis: generateMockAnalysis('陈安妮', '高级客户经理')
  },
  
  // Medium Priority (Normal)
  {
    id: '2',
    jobTitle: '珠宝销售',
    name: '李四',
    gender: '男',
    age: '25岁',
    location: '北京',
    avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop',
    tags: ['珠宝销售', '沟通能力强'],
    status: ResumeStatus.PENDING,
    matchRate: 60,
    priority: 'NORMAL',
    experience: '1年经验',
    education: '本科',
    analysis: generateMockAnalysis('李四', '珠宝销售')
  },
  {
    id: '3',
    jobTitle: '珠宝销售顾问',
    name: '张三',
    gender: '男',
    age: '24岁',
    location: '北京',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    tags: ['销售业绩优秀', '沟通能力强'],
    status: ResumeStatus.PENDING,
    matchRate: 58,
    priority: 'NORMAL',
    experience: '1年经验',
    education: '大专',
    analysis: {
      keywords: {
        positive: ["销售业绩优秀", "沟通能力强"],
        negative: ["学历不达标(大专)", "年限不足(1年)"],
        neutral: ["珠宝销售", "本地人"]
      },
      highlights: [
        "过往销售业绩突出，曾获季度销冠，具备较强的销售潜质。",
        "具备珠宝行业基础认知，上手速度快。"
      ],
      risks: [
        "【硬性缺失】学历为大专，未达到‘全日制本科’的硬性要求。",
        "【硬性缺失】仅有1年经验，远低于要求的3年，成熟度可能不足。"
      ],
      evaluation: "虽然销售能力突出，但学历与工龄两项硬性指标均未达标，建议作为破格录用的储备人才考察。",
      radarData: [85, 40, 75, 60, 80],
      extractedContent: `
# 个人简历

**基本信息**
姓名：张三  
性别：男  
年龄：24岁  
籍贯：北京  
学历：大专（北京联合大学 - 市场营销）  
工作年限：1年  

**工作经历**
2022.06 - 至今 | 周大福珠宝 | 销售顾问
- 负责门店珠宝产品的销售与推广，月均销售额达 50万+。
- 维护VIP客户关系，通过微信等渠道进行二次营销，复购率提升15%。
- 2023年Q1获得门店“季度销售冠军”称号。
- 协助店长进行货品盘点及陈列调整。

**自我评价**
性格开朗，善于沟通，对销售工作充满热情。虽然工作时间不长，但抗压能力强，愿意学习新知识。希望能加入更大的平台发展。
      `
    }
  },
  {
    id: '9',
    jobTitle: 'HRBP',
    name: '赵六',
    gender: '男',
    age: '30岁',
    location: '深圳',
    avatarUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop',
    tags: ['5年人力资源经验', '招聘专家'],
    status: ResumeStatus.PASSED,
    matchRate: 88,
    priority: 'NORMAL',
    experience: '5年经验',
    education: '本科',
    analysis: generateMockAnalysis('赵六', 'HRBP')
  },

  // Low Priority
  {
    id: '4',
    jobTitle: '电商运营',
    name: '刘耀阳',
    gender: '男',
    age: '31岁',
    location: '徐州',
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&h=150&fit=crop',
    tags: ['期望: 安全员', '期望: 徐州'],
    status: ResumeStatus.REJECTED,
    matchRate: 20,
    priority: 'LOW',
    experience: '5年经验',
    education: '大专',
    lowPriorityReasons: ['意向不符', '纯电商'],
    analysis: generateMockAnalysis('刘耀阳', '电商运营')
  },
  {
    id: '5',
    jobTitle: '行政助理',
    name: '周七',
    gender: '女',
    age: '23岁',
    location: '北京',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop',
    tags: ['行政经验不足', '居住地远'],
    status: ResumeStatus.PENDING,
    matchRate: 35,
    priority: 'LOW',
    experience: '应届生',
    education: '本科',
    lowPriorityReasons: ['经验不足'],
    analysis: generateMockAnalysis('周七', '行政助理')
  },
  {
    id: '6',
    jobTitle: '销售',
    name: '郑八',
    gender: '男',
    age: '29岁',
    location: '上海',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    tags: ['行业跨度大'],
    status: ResumeStatus.PENDING,
    matchRate: 40,
    priority: 'LOW',
    experience: '4年经验',
    education: '大专',
    lowPriorityReasons: ['行业不符'],
    analysis: generateMockAnalysis('郑八', '销售')
  },
   {
    id: '7',
    jobTitle: '销售',
    name: '郑九',
    gender: '男',
    age: '29岁',
    location: '上海',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    tags: ['行业跨度大'],
    status: ResumeStatus.PENDING,
    matchRate: 40,
    priority: 'LOW',
    experience: '4年经验',
    education: '大专',
    lowPriorityReasons: ['行业不符'],
    analysis: generateMockAnalysis('郑九', '销售')
  },
  {
    id: '8',
    jobTitle: '销售',
    name: '钱十',
    gender: '男',
    age: '29岁',
    location: '上海',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    tags: ['行业跨度大'],
    status: ResumeStatus.PENDING,
    matchRate: 40,
    priority: 'LOW',
    experience: '4年经验',
    education: '大专',
    lowPriorityReasons: ['行业不符'],
    analysis: generateMockAnalysis('钱十', '销售')
  }
];
