import React from 'react';
import { Code2, Globe, BarChart2, Wrench, BookOpen } from 'lucide-react';
import SkillsHeader from './SkillsHeader';
import SkillCategoryCard from './SkillCategoryCard';
import CompetitiveCard from './CompetitiveCard';
import {
  IconC,
  IconCpp,
  IconJava,
  IconPython,
  IconHTML,
  IconCSS,
  IconJS,
  IconFlask,
  IconReact,
  IconNumPy,
  IconPandas,
  IconMySQL,
  IconMachineLearning,
  IconGit,
  IconGitHub,
  IconVSCode,
  IconLinux,
  IconOOP,
  IconComputerNetworks,
  IconDataAnalysis,
  IconDSA
} from './SkillIcons';
import './SkillsPage.css';

const CATEGORIES_ROW_1 = [
  {
    number: '01',
    title: 'Programming Languages',
    icon: Code2,
    direction: 'left',
    staggerDelay: 0,
    skills: [
      { name: 'C', icon: IconC, anim: 'c' },
      { name: 'C++', icon: IconCpp, anim: 'cpp' },
      { name: 'Java', icon: IconJava, anim: 'java' },
      { name: 'Python', icon: IconPython, anim: 'python' }
    ],
    description: 'Build logic. Solve problems. Create solutions.'
  },
  {
    number: '02',
    title: 'Web Development',
    icon: Globe,
    direction: 'up',
    staggerDelay: 100,
    skills: [
      { name: 'HTML', icon: IconHTML, anim: 'scale' },
      { name: 'CSS', icon: IconCSS, anim: 'scale' },
      { name: 'JavaScript', icon: IconJS, anim: 'scale' },
      { name: 'Flask', icon: IconFlask, anim: 'scale' },
      { name: 'React', icon: IconReact, anim: 'react' }
    ],
    description: 'Design. Develop. Deploy. Improve.'
  },
  {
    number: '03',
    title: 'Data & Libraries',
    icon: BarChart2,
    direction: 'right',
    staggerDelay: 200,
    skills: [
      { name: 'NumPy', icon: IconNumPy, anim: 'numpy' },
      { name: 'Pandas', icon: IconPandas, anim: 'pandas' },
      { name: 'MySQL', icon: IconMySQL, anim: 'mysql' },
      { name: 'Machine Learning', icon: IconMachineLearning, anim: 'ml' }
    ],
    description: 'Analyze data. Find insights. Build intelligent solutions.'
  }
];

const CATEGORIES_ROW_2 = [
  {
    number: '04',
    title: 'Tools & Platforms',
    icon: Wrench,
    direction: 'left',
    staggerDelay: 0,
    skills: [
      { name: 'Git', icon: IconGit, anim: 'git' },
      { name: 'GitHub', icon: IconGitHub, anim: 'github' },
      { name: 'VS Code', icon: IconVSCode, anim: 'vscode' },
      { name: 'Linux', icon: IconLinux, anim: 'linux' }
    ],
    description: 'Tools that power my workflow.'
  },
  {
    number: '05',
    title: 'Core Concepts',
    icon: BookOpen,
    direction: 'up',
    staggerDelay: 100,
    skills: [
      { name: 'OOP', icon: IconOOP, anim: 'oop' },
      { name: 'Computer Networks', icon: IconComputerNetworks, anim: 'networks' },
      { name: 'Data Analysis', icon: IconDataAnalysis, anim: 'data' },
      { name: 'DSA', icon: IconDSA, anim: 'dsa' }
    ],
    description: 'Strong foundations for real-world problem solving.'
  }
];

export default function SkillsPage({ onOpenContact, onOpenResume }) {
  return (
    <div className="skills-page-wrapper">
      <div className="skills-container">
        {/* Top Eyebrow & Mask Reveal Intro Section */}
        <SkillsHeader />

        {/* Categories 3x2 Grid */}
        <div className="skills-grid">
          {/* Row 1: 01, 02, 03 */}
          {CATEGORIES_ROW_1.map((cat) => (
            <SkillCategoryCard
              key={cat.number}
              number={cat.number}
              title={cat.title}
              icon={cat.icon}
              skills={cat.skills}
              description={cat.description}
              direction={cat.direction}
              staggerDelay={cat.staggerDelay}
            />
          ))}

          {/* Row 2: 04, 05 */}
          {CATEGORIES_ROW_2.map((cat) => (
            <SkillCategoryCard
              key={cat.number}
              number={cat.number}
              title={cat.title}
              icon={cat.icon}
              skills={cat.skills}
              description={cat.description}
              direction={cat.direction}
              staggerDelay={cat.staggerDelay}
            />
          ))}

          {/* Row 2: 06 Competitive Programming */}
          <CompetitiveCard
            number="06"
            title="Competitive Programming"
            description="Practice. Improve. Solve. Repeat."
            direction="right"
            staggerDelay={200}
          />
        </div>
      </div>
    </div>
  );
}
