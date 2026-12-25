/* eslint-disable max-len */
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaGit, FaDatabase } from 'react-icons/fa';
import { SiCplusplus, SiPhp, SiFirebase, SiSpringboot, SiDjango, SiMysql, SiEclipseide, SiPycharm, SiAndroidstudio, SiFigma, SiUnity, SiGooglegemini, SiOpenai, SiClaude, SiGithubcopilot, SiHuggingface, SiMistralai } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { TbLetterC } from 'react-icons/tb'; // Use a generic "C" icon for C#

const SVGIcon = ({ children, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 128 128"
    width="100%"
    height="100%"
    {...props}
  >
    {children}
  </svg>
);

const JavaScript = (props: React.SVGProps<SVGSVGElement>) => (
  <SVGIcon {...props}>
    <path fill="#F7DF1E" d="M0 0h128v128H0z" />
    <path d="M99.3 89.3c-2.9 4.3-7.5 7.9-14.5 7.9-5.9 0-10.5-2.7-12.8-6.6l5.9-3.5c1.6 2.6 3.5 4.3 6.9 4.3 3.3 0 5.3-1.6 5.3-3.8 0-2.6-2-3.6-5.5-5.1l-1.4-.6c-5.4-2.2-9-5.6-9-11.7 0-5.9 4.6-10.2 11.5-10.2 5.2 0 9.2 2.1 12.1 6.3l-5.6 3.7c-1.5-2.2-2.9-3.2-5.4-3.2-2.2 0-3.8 1.3-3.8 3.2 0 2.3 1.6 3.2 4.6 4.6l1.4.6c6.6 2.8 10.2 6.1 10.2 12.3 0 6.9-4.8 11.3-13.2 11.3-8.2 0-14.3-4-17.2-9.6l6-3.6c1.8 3.7 4.5 6.4 9.9 6.4 4.5 0 7.3-2.2 7.3-5.3 0-3.3-2.7-4.6-6.3-6.3l-1.4-.6c-5.7-2.4-9.6-5.8-9.6-12 0-6.1 4.7-10.6 11.9-10.6 6.3 0 10.7 2.9 13.5 7.2l-5.8 3.5zM48 56.4c0-7.8-4.9-12.7-12.2-12.7-7.5 0-12.4 5-12.4 12.7 0 7.6 4.9 12.7 12.4 12.7 7.3 0 12.2-5.1 12.2-12.7zm-18.9 0c0-4.6 2.4-7.9 6.7-7.9s6.7 3.3 6.7 7.9-2.4 7.9-6.7 7.9-6.7-3.3-6.7-7.9z"/>
  </SVGIcon>
);

export const SkillIcons = {
  Java: <FaJava />,
  Python: <FaPython />,
  CPlusPlus: <SiCplusplus />,
  CSharp: <TbLetterC />, // Use a generic "C" icon for C#
  PHP: <SiPhp />,
  HTML5: <FaHtml5 />,
  CSS3: <FaCss3Alt />,
  JavaScript: <FaJs />,
  SQL: <FaDatabase />,
  Nodejs: <FaNodeJs />,
  Firebase: <SiFirebase />,
  SpringBoot: <SiSpringboot />,
  Django: <SiDjango />,
  MySQL: <SiMysql />,
  Eclipse: <SiEclipseide />,
  PyCharm: <SiPycharm />,
  AndroidStudio: <SiAndroidstudio />,
  Figma: <SiFigma />,
  Unity: <SiUnity />,
  VSCode: <VscVscode />,
  Oracle: <FaDatabase />,
  Git: <FaGit />,
  AmazonQ: <FaAws />,
  Gemini: <SiGooglegemini />,
  ChatGPT: <SiOpenai />,
  Claude: <SiClaude />,
  Copilot: <SiGithubcopilot />,
  HuggingFace: <SiHuggingface />,
  Mistral: <SiMistralai />,
};