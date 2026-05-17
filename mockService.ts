import { UserProfile, CareerAnalysis } from '../types';

const mockAnalysis: CareerAnalysis = {
  summary: '您是一位充满潜力的计算机专业学生，具备扎实的技术基础和良好的学习能力。通过分析您的背景，我们认为您在互联网技术领域具有出色的发展潜力。您的逻辑思维能力强，善于分析问题并找到解决方案。建议您重点关注产品经理、数据分析师或软件工程师等方向。',
  suitableRoles: [
    {
      role: '产品经理 (Product Manager)',
      industry: '互联网/科技',
      matchReason: '您具备良好的沟通能力和逻辑思维，对用户需求有敏锐的洞察力，这些都是优秀产品经理必备的素质。',
      matchScore: 85,
      interviewPrep: [
        {
          roundName: '第一轮：业务初试',
          focus: '了解候选人的产品思维和基本认知',
          questions: [
            {
              question: '请介绍一款您常用的产品，并分析其优缺点？',
              keyPoint: '产品思维、用户视角、竞品分析能力',
              starMethodTip: '选择一款熟悉的产品，先讲优点再讲缺点，最后给出改进建议。使用具体数据支撑您的观点。'
            },
            {
              question: '您是如何理解产品经理这个岗位的？',
              keyPoint: '岗位认知、职业理解',
              starMethodTip: '从产品定义、核心职责、所需技能等方面阐述，结合自身优势说明为什么适合这个岗位。'
            },
            {
              question: '如果您负责一个新产品，您会如何规划？',
              keyPoint: '产品规划能力、方法论',
              starMethodTip: '按照市场调研→用户分析→需求优先级→开发计划的逻辑来回答，体现系统性思维。'
            }
          ]
        },
        {
          roundName: '第二轮：案例面试',
          focus: '考察实际问题解决能力',
          questions: [
            {
              question: '假设您负责一个短视频APP的增长策略，您会怎么做？',
              keyPoint: '增长策略、数据分析能力',
              starMethodTip: '从用户获取、留存、变现三个维度分析，给出具体的运营策略和KPI指标。'
            },
            {
              question: '如何处理产品开发过程中的需求变更？',
              keyPoint: '需求管理、沟通协调能力',
              starMethodTip: '说明需求评审流程、优先级评估方法，以及如何与开发团队沟通。'
            }
          ]
        },
        {
          roundName: '第三轮：终面',
          focus: '价值观和文化契合度',
          questions: [
            {
              question: '您为什么选择我们公司？',
              keyPoint: '公司认知、职业规划',
              starMethodTip: '提前了解公司业务和文化，结合自身发展说明匹配度。'
            },
            {
              question: '您的职业规划是什么？',
              keyPoint: '职业目标、发展路径',
              starMethodTip: '分短期和长期目标，说明如何在目标公司实现这些目标。'
            }
          ]
        }
      ]
    },
    {
      role: '软件工程师 (Software Engineer)',
      industry: '互联网/科技',
      matchReason: '您具备扎实的编程基础，对技术有浓厚兴趣，适合从事软件开发工作。',
      matchScore: 78,
      interviewPrep: [
        {
          roundName: '第一轮：技术笔试',
          focus: '数据结构和算法基础',
          questions: [
            {
              question: '请实现一个快速排序算法',
              keyPoint: '算法实现能力',
              starMethodTip: '先说明算法思想，再写出代码，最后分析时间复杂度。'
            },
            {
              question: '什么是二叉树的深度优先遍历？有几种方式？',
              keyPoint: '数据结构基础',
              starMethodTip: '分别说明前序、中序、后序遍历的顺序和应用场景。'
            }
          ]
        },
        {
          roundName: '第二轮：技术面试',
          focus: '技术深度和项目经验',
          questions: [
            {
              question: '请介绍您最有挑战的项目经历',
              keyPoint: '项目经验、技术能力',
              starMethodTip: '使用STAR方法：背景→任务→行动→结果，突出技术难点和解决方案。'
            },
            {
              question: 'TCP和UDP的区别是什么？',
              keyPoint: '计算机网络基础',
              starMethodTip: '从可靠性、传输速度、应用场景等方面对比说明。'
            }
          ]
        },
        {
          roundName: '第三轮：HR面试',
          focus: '综合素质和文化匹配',
          questions: [
            {
              question: '您为什么想成为一名工程师？',
              keyPoint: '职业动机',
              starMethodTip: '结合个人经历说明对技术的热情和追求。'
            }
          ]
        }
      ]
    }
  ],
  potentialOffers: [
    {
      companyType: '互联网大厂',
      targetCompanies: ['字节跳动', '腾讯', '阿里巴巴', '美团'],
      expectedInternSalary: '200-300元/天',
      internshipContent: '参与核心产品的开发，接触前沿技术，获得导师指导'
    },
    {
      companyType: '科技创新公司',
      targetCompanies: ['小红书', '快手', '拼多多', 'B站'],
      expectedInternSalary: '150-250元/天',
      internshipContent: '快速成长机会，参与从0到1的项目'
    }
  ],
  bigTechStrategy: {
    overview: '为了冲刺大厂Offer，您需要在以下几个方面进行提升：项目经验、技术能力、面试技巧和行业认知。',
    currentShortcomings: [
      {
        issue: '项目经验不够丰富',
        impact: '在面试中难以展示实际能力',
        remedy: '主动参与开源项目或创建个人项目，积累实战经验'
      },
      {
        issue: '算法基础需要加强',
        impact: '技术面试中可能表现不佳',
        remedy: '每天坚持刷题，重点掌握高频算法题'
      },
      {
        issue: '缺乏大厂实习经历',
        impact: '简历筛选阶段可能被淘汰',
        remedy: '积极投递大厂实习岗位，争取暑期实习机会'
      }
    ],
    capabilityContrast: [
      { dimension: '技术能力', currentScore: 70, targetScore: 90 },
      { dimension: '项目经验', currentScore: 60, targetScore: 85 },
      { dimension: '沟通能力', currentScore: 80, targetScore: 85 },
      { dimension: '行业认知', currentScore: 65, targetScore: 80 }
    ],
    actionRoadmap: [
      {
        phase: '第一阶段：基础夯实（1-2个月）',
        tasks: [
          { name: '算法刷题', priority: 'High', description: '每天刷3-5道算法题，重点攻克高频题' },
          { name: '技术博客', priority: 'Medium', description: '每周写一篇技术博客，加深理解' }
        ]
      },
      {
        phase: '第二阶段：项目实战（2-3个月）',
        tasks: [
          { name: '个人项目', priority: 'High', description: '完成一个完整的个人项目，部署上线' },
          { name: '开源贡献', priority: 'Medium', description: '参与开源项目，积累贡献记录' }
        ]
      },
      {
        phase: '第三阶段：面试冲刺（1个月）',
        tasks: [
          { name: '模拟面试', priority: 'High', description: '参加模拟面试，积累经验' },
          { name: '简历优化', priority: 'High', description: '反复打磨简历，突出亮点' }
        ]
      }
    ],
    recommendedProjects: [
      {
        name: '个人博客系统',
        description: '使用React/Node.js构建一个现代化的博客平台',
        skillsTargeted: ['React', 'Node.js', '数据库设计', 'RESTful API']
      },
      {
        name: '电商后台管理系统',
        description: '开发一个完整的电商后台管理系统',
        skillsTargeted: ['Vue/React', '权限管理', '数据可视化', '性能优化']
      }
    ],
    networkingStrategies: [
      {
        method: 'LinkedIn社交',
        executionGuide: '完善个人资料，主动连接行业人士，定期分享技术内容'
      },
      {
        method: '技术社区参与',
        executionGuide: '在GitHub、掘金、CSDN等平台活跃，建立个人品牌'
      },
      {
        method: '校友内推',
        executionGuide: '联系校友获取内推机会，提高简历通过率'
      }
    ]
  },
  resumeAdvice: '您的简历整体结构良好，但还可以进一步优化。建议增加更多量化成果，使用STAR方法描述项目经历，突出关键技能和成就。',
  generatedResumes: [
    {
      targetRole: '产品经理',
      content: `# 张明\n\n+86 138-0000-0000 | zhangming@email.com | 北京 | [LinkedIn](https://linkedin.com) | [GitHub](https://github.com)\n\n## 专业总结\n\n具有计算机科学背景的产品经理候选人，对互联网产品有深入理解，具备良好的逻辑思维和用户视角。在校期间参与多个项目开发，积累了丰富的产品设计和项目管理经验。\n\n## 教育背景\n\n### 北京大学 | 计算机科学与技术 | 本科\n2021.09 - 2025.06\n\n- GPA: 3.8/4.0，专业排名前10%\n- 主修课程：数据结构、算法设计、操作系统、计算机网络\n\n## 项目经验\n\n### 校园二手交易平台 | 产品负责人\n2023.03 - 2023.09\n\n- **[需求分析]** 调研校园二手交易痛点，收集500+用户反馈，提炼核心需求\n- **[产品设计]** 设计完整的产品方案，包括用户端和管理后台，输出PRD文档\n- **[项目管理]** 带领5人开发团队，协调UI/UX、前端、后端资源，按时交付\n- **[运营推广]** 上线首月获得2000+注册用户，日均交易量突破100单\n\n### AI学习助手 | 产品经理\n2024.01 - 2024.06\n\n- **[市场调研]** 分析在线教育市场，识别AI辅助学习的机会点\n- **[功能规划]** 设计智能答疑、个性化推荐、学习进度追踪等核心功能\n- **[用户增长]** 通过校园推广活动，实现30%的周增长率\n\n## 实习经历\n\n### 字节跳动 | 产品运营实习生\n2023.07 - 2023.09\n\n- **[活动运营]** 策划并执行暑期校园活动，覆盖100+高校，参与人数5万+\n- **[数据分析]** 建立用户行为分析体系，输出周度运营报告\n- **[跨部门协作]** 与产品、研发、市场团队紧密配合，推动项目落地\n\n## 技能清单\n\n- **产品工具**: Axure、Figma、XMind、飞书文档\n- **数据分析**: Excel、SQL、Python基础\n- **技术理解**: HTML/CSS、JavaScript、数据库基础\n- **语言能力**: 英语六级，读写流利\n\n## 荣誉奖项\n\n- 2023年 国家奖学金\n- 2022年 校优秀学生干部\n- 2022年 程序设计竞赛省级二等奖`,
      improvements: [
        {
          section: '项目经历',
          originalIssue: '描述较为笼统，缺乏量化成果',
          improvement: '增加具体数据和成果指标，使用STAR方法',
          strategicValue: '大厂面试官重视数据驱动的思维方式'
        },
        {
          section: '技能清单',
          originalIssue: '技能描述不够具体',
          improvement: '明确掌握程度和实际应用场景',
          strategicValue: '让面试官快速了解你的技能深度'
        }
      ]
    }
  ],
  strengthProfile: {
    execution: 85,
    influencing: 75,
    relationship: 80,
    strategic: 70
  }
};

export const analyzeProfile = async (profile: UserProfile): Promise<CareerAnalysis> => {
  await new Promise(resolve => setTimeout(resolve, 2000));
  return { ...mockAnalysis };
};

export const analyzeResume = async (fileBase64: string, mimeType: string, language: 'zh' | 'en'): Promise<CareerAnalysis> => {
  await new Promise(resolve => setTimeout(resolve, 2000));
  return { ...mockAnalysis };
};

export const parseUserTextToProfile = async (text: string): Promise<Partial<UserProfile>> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return {
    name: '张明',
    university: '北京大学',
    year: 'Junior (大三)',
    major: '计算机科学与技术',
    experiences: [
      {
        id: '1',
        type: 'Internship',
        name: '字节跳动',
        role: '产品运营实习生',
        date: '2023.07 - 2023.09',
        description: '参与暑期校园活动策划，负责用户增长运营'
      }
    ],
    intendedRoles: ['产品经理']
  };
};
