'use client';

import React from 'react';
import Link from 'next/link';
import { SkillIcons } from '@/components/common/skill-icons';

type Skill = { name: string; icon: React.ReactElement; proficiency?: string; url?: string };
type SkillCategory = { category: string; skills: Skill[] };

const categorizedSkills: SkillCategory[] = [
  {
    category: 'Languages & Web',
    skills: [
      { name: 'Java', icon: SkillIcons.Java, url: 'https://www.tpointtech.com/java-tutorial' },
      { name: 'Python', icon: SkillIcons.Python, url: 'https://www.tpointtech.com/python-tutorial' },
      { name: 'C/C++', icon: SkillIcons.CPlusPlus, url: 'https://www.tpointtech.com/cpp-tutorial' },
      { name: 'C#', icon: SkillIcons.CSharp, url: 'https://www.tpointtech.com/c-sharp-tutorial' },
      { name: 'PHP', icon: SkillIcons.PHP, url: 'https://www.tpointtech.com/php-tutorial' },
      { name: 'HTML', proficiency: 'Expert', icon: SkillIcons.HTML5, url: 'https://www.tpointtech.com/html-tutorial' },
      { name: 'CSS', icon: SkillIcons.CSS3, url: 'https://www.tpointtech.com/css-tutorial' },
      { name: 'JavaScript', icon: SkillIcons.JavaScript, url: 'https://www.tpointtech.com/javascript-tutorial' },
      { name: 'SQL', icon: SkillIcons.SQL, url: 'https://www.tpointtech.com/sql-tutorial' },
    ],
  },
  {
    category: 'Frameworks & Databases',
    skills: [
      { name: 'Spring Boot', icon: SkillIcons.SpringBoot, url: 'https://www.tpointtech.com/spring-boot-tutorial' },
      { name: 'Django', icon: SkillIcons.Django, url: 'https://www.tpointtech.com/django-tutorial' },
      { name: 'MySQL', icon: SkillIcons.MySQL, url: 'https://www.tpointtech.com/mysql-tutorial' },
      { name: 'Firebase', icon: SkillIcons.Firebase, url: 'https://www.tpointtech.com/firebase' },
      { name: 'Oracle', icon: SkillIcons.Oracle, url: 'https://www.tpointtech.com/oracle-tutorial' },
    ],
  },
  {
    category: 'Tools & IDEs',
    skills: [
      { name: 'Eclipse', icon: SkillIcons.Eclipse, url: 'https://www.eclipse.org/downloads/' },
      { name: 'PyCharm', icon: SkillIcons.PyCharm, url: 'https://www.jetbrains.com/pycharm/download/' },
      { name: 'Android Studio', icon: SkillIcons.AndroidStudio, url: 'https://www.tpointtech.com/android-studio' },
      { name: 'VS Code', icon: SkillIcons.VSCode, url: 'https://code.visualstudio.com/download' },
      { name: 'Figma', icon: SkillIcons.Figma, url: 'https://www.figma.com/downloads/' },
      { name: 'Unity', icon: SkillIcons.Unity, url: 'https://www.tpointtech.com/unity' },
    ],
  },
  {
    category: 'AI Tools',
    skills: [
      { name: 'Amazon Q', icon: SkillIcons.AmazonQ, url: 'https://aws.amazon.com/q/' },
      { name: 'Gemini', icon: SkillIcons.Gemini, url: 'https://gemini.google.com/' },
      { name: 'ChatGPT', icon: SkillIcons.ChatGPT, url: 'https://chat.openai.com/' },
      { name: 'Claude', icon: SkillIcons.Claude, url: 'https://claude.ai/' },
      { name: 'GitHub Copilot', icon: SkillIcons.Copilot, url: 'https://github.com/features/copilot' },
      { name: 'Hugging Face', icon: SkillIcons.HuggingFace, url: 'https://huggingface.co/' },
      { name: 'Mistral AI', icon: SkillIcons.Mistral, url: 'https://mistral.ai/' },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="w-full py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">My Skills</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            A snapshot of my technical abilities and expertise, organized by category.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto space-y-12">
          {categorizedSkills.map((category) => (
            <div key={category.category}>
              <h3 className="font-headline text-2xl font-bold mb-6 text-center">{category.category}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill) => (
                  <Link
                    key={skill.name}
                    href={skill.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 border rounded-lg bg-background hover:shadow-md hover:border-primary transition-all cursor-pointer"
                  >
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-primary">
                      {skill.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{skill.name}</h4>
                      {skill.proficiency && <p className="text-sm text-muted-foreground">{skill.proficiency}</p>}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}