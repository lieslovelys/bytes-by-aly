import type { FC } from 'react'
import {
  Activity,
  Bot,
  Brain,
  Bug,
  Code2,
  Cloud,
  Database,
  Fingerprint,
  Flame,
  HardDrive,
  Hexagon,
  Layers,
  FolderKanban,
  Monitor,
  Network,
  PenLine,
  PenTool,
} from 'lucide-react'

interface SkillIconProps {
  name: string
  className?: string
}

export const SkillIcon: FC<SkillIconProps> = ({ name, className = 'size-4 shrink-0' }) => {
  const shared = {
    className,
    'aria-hidden': true as const,
    focusable: false,
  }

  switch (name) {
    case 'TypeScript':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path fill="#FFFFFF" d="M3 10h10v2H9v9H7v-9H3zm12 7c.7 1.4 3 2.2 3.6.7.7-1.8-4.6-1.4-4.6-4.7 0-3.9 6-4.1 7-.8l-2 .9c-.6-1.6-2.8-1.4-2.8-.1 0 1.5 4.8 1.5 4.8 4.6 0 4.3-6.2 4.6-7.8.5z" />
        </svg>
      )
    case 'PHP':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <ellipse cx="12" cy="12" rx="12" ry="7" fill="#777BB4" />
          <text x="12" y="15" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontStyle="italic" fontSize="10" fill="#FFFFFF">php</text>
        </svg>
      )
    case 'Cloudflare Workers':
      return <Cloud className={`${className} text-[#F6821F]`} aria-hidden="true" />
    case 'D1 (SQLite)':
      return <Database className={`${className} text-[#38BDF8]`} aria-hidden="true" />
    case 'Drizzle ORM':
      return <Layers className={`${className} text-[#C5F74F]`} aria-hidden="true" />
    case 'Cloudflare R2':
      return <HardDrive className={`${className} text-[#F6821F]`} aria-hidden="true" />
    case 'Hono':
      return <Flame className={`${className} text-[#FF6B35]`} aria-hidden="true" />
    case 'Biometric Device':
      return <Fingerprint className={`${className} text-[#A3D5B2]`} aria-hidden="true" />
    case 'Solidity':
      return <Layers className={`${className} text-[#A8ACCE]`} aria-hidden="true" />
    case 'BNB Smart Chain':
      return <Hexagon className={`${className} text-[#F0B90B]`} aria-hidden="true" />
    case 'Web3 / IPFS':
      return <Network className={`${className} text-[#65C2CB]`} aria-hidden="true" />
    case 'JavaScript':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#F7DF1E" d="M0 0h24v24H0z" />
          <path fill="#000000" d="M22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.221.24 1.05-.645 1.486-1.68 1.41-.825-.105-1.32-.496-1.77-1.141l-1.814 1.05c.42.826 1.005 1.38 1.874 1.71 1.86.66 4.095.33 4.605-1.619.015-.03.045-.195.045-.225v-.06c0-.015.015-.03.015-.06.015-.09.045-.24.045-.375ZM11.085 11h2.176v7.334c0 .855-.03 1.65-.24 2.205-.345.96-1.185 1.425-2.385 1.425-1.14 0-1.92-.48-2.43-1.38-.285-.525-.39-1.05-.405-1.935l2.025-.12c.045.69.195 1.065.405 1.305.18.21.495.33.825.33.675 0 1.05-.345 1.155-1.08.06-.39.06-.825.06-1.35V11Z" />
        </svg>
      )
    case 'HTML':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#E34F26" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" />
          <path fill="#EF652A" d="M12 22.006l6.856-1.899L20.5 2.182H12v19.824z" />
          <path fill="#EBEBEB" d="M12 9.75H8.531l-.232-2.718L12 7.031V4.407H5.438l.68 7.969H12V9.75zm0 6.643l-.014.004-3.666-.99-.234-2.624H5.438l.427 4.887 6.121 1.7 6.124-1.697.014-.158H12v-1.122z" />
          <path fill="#FFFFFF" d="M12 9.75h3.693l-.337 3.771-3.356.906V16.39l3.677-.99.337-3.771H12V9.75zm6.591-5.343H12v2.624h6.357l-.232-2.624z" />
        </svg>
      )
    case 'CSS':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#1572B6" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" />
          <path fill="#33A9DC" d="M12 22.006l6.856-1.899L20.5 2.182H12v19.824z" />
          <path fill="#EBEBEB" d="M12 9.75H8.531l.233 2.625H12V9.75zm0-5.343H5.625l.234 2.625H12V4.407zm0 11.983l-.014.004-3.111-.844-.199-2.25H6.188l.39 4.39 5.408 1.5 5.41-1.498.014-.158H12v-1.144z" />
          <path fill="#FFFFFF" d="M12 9.75h3.44l-.234 2.625H12v2.625h3.206l-.338 3.771-3.123.844-.014-.004v1.148l5.41-1.498.736-8.243.234-2.625.234-2.625H12v2.624h6.094l-.234 2.625H12V9.75z" />
        </svg>
      )
    case 'C++':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#00599C" d="M22.394 6.002a2.404 2.404 0 0 0-1.201-2.08L13.203.04a2.408 2.408 0 0 0-2.406 0L2.808 3.922A2.404 2.404 0 0 0 1.606 6v7.76c0 .857.458 1.651 1.202 2.081l7.989 3.881a2.408 2.408 0 0 0 2.406 0l7.989-3.881a2.404 2.404 0 0 0 1.202-2.08V6.002z" />
          <path fill="#FFFFFF" d="M12 18.006c-3.314 0-6-2.686-6-6s2.686-6 6-6c1.884 0 3.56.868 4.654 2.227l-1.758 1.411A3.742 3.742 0 0 0 12 8.249c-2.071 0-3.75 1.679-3.75 3.75s1.679 3.75 3.75 3.75c1.196 0 2.263-.561 2.946-1.431l1.737 1.437A5.962 5.962 0 0 1 12 18.006z" />
          <path fill="#659AD2" d="M17.2 10.5v1.2H16v1.1h1.2v1.2h1.1v-1.2h1.2v-1.1h-1.2v-1.2h-1.1zm3.8 0v1.2h-1.2v1.1h1.2v1.2h1.1v-1.2h1.2v-1.1h-1.2v-1.2h-1.1z" />
        </svg>
      )
    case 'Python':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#3776AB" d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.006 2.75h5.813v.825H3.874S0 5.766 0 11.914c0 6.15 3.402 5.924 3.402 5.924h2.032v-2.858s-.11-3.402 3.346-3.402h5.758s3.236.052 3.236-3.18V3.18S18.3 0 11.914 0zm-3.23 1.834c.64 0 1.156.516 1.156 1.156 0 .638-.516 1.154-1.156 1.154-.638 0-1.154-.516-1.154-1.154 0-.64.516-1.156 1.154-1.156z" />
          <path fill="#FFD438" d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.006-2.75h-5.813v-.825h8.145s3.874.465 3.874-5.683c0-6.148-3.402-5.924-3.402-5.924h-2.032v2.858s.11 3.402-3.346 3.402H9.392s-3.236-.052-3.236 3.18v5.234s-.528 3.164 5.858 3.164zm3.23-1.834c-.64 0-1.156-.516-1.156-1.156 0-.638.516-1.154 1.156-1.154.638 0 1.154.516 1.154 1.154 0 .64-.516 1.156-1.154 1.156z" />
        </svg>
      )
    case 'VB.NET':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <rect width="24" height="24" rx="4" fill="#512BD4" />
          <path fill="#FFFFFF" d="M8.5 16.5H6.8L5 10h1.6l1.1 4.5 1.1-4.5h1.5l-1.8 6.5zm5.5 0H11V7.5h3c1.3 0 2.2.8 2.2 2 0 .8-.5 1.5-1.2 1.8.9.3 1.5 1 1.5 2 0 1.5-1 2.5-2.5 2.5zm-1.6-5.2h1.4c.5 0 .9-.3.9-.8s-.4-.8-.9-.8h-1.4v1.6zm0 3.8h1.5c.6 0 1-.4 1-.9s-.4-.9-1-.9h-1.5v1.8z" />
        </svg>
      )
    case 'React.js':
      return (
        <svg {...shared} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#5FA04E" d="M12 2.163l9.88 5.704v11.408L12 24.979 2.12 19.275V7.867L12 2.163zm-.8 3.5L4.5 9.475v6.942l6.7 3.868 6.7-3.868V9.475l-6.7-3.812zm.8 4.24l4.5 2.598v5.196L12 20.295l-4.5-2.598V12.5l4.5-2.597z" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#06B6D4" d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#F0F6FC" d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.97 3.22 9.18 7.69 10.67.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.32-3.79-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.6 10.6 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.33-2.64 5.29-5.15 5.56.4.35.76 1.04.76 2.1v3.11c0 .3.2.65.78.54a11.26 11.26 0 0 0 7.68-10.67C23.25 5.48 18.27.5 12 .5Z" />
        </svg>
      )
    case 'Vercel':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#FFFFFF" d="m12 1 12 21H0Z" />
        </svg>
      )
    case 'Figma':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#0ACF83" d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z" />
          <path fill="#A259FF" d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" />
          <path fill="#F24E1E" d="M4 4c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" />
          <path fill="#FF7262" d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z" />
          <path fill="#1ABCFE" d="M20 12c0 2.208-1.792 4-4 4h-4V8h4c2.208 0 4 1.792 4 4z" />
        </svg>
      )
    case 'Jira':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#0052CC" d="M11.53 2c0 2.4-1.97 4.35-4.4 4.35H3.59c-.88 0-1.59.71-1.59 1.59v3.54c0 2.4 1.97 4.35 4.4 4.35h3.54c.88 0 1.59-.71 1.59-1.59V2z" />
          <path fill="#2684FF" d="M11.53 10.52c0 2.4-1.97 4.35-4.4 4.35H3.59c-.88 0-1.59.71-1.59 1.59V20c0 .88.71 1.59 1.59 1.59h3.54c2.4 0 4.4-1.97 4.4-4.4v-6.67z" />
          <path fill="#0052CC" d="M20.41 6.35c0-.88-.71-1.59-1.59-1.59h-3.54c-2.4 0-4.4 1.97-4.4 4.35v6.67c0 2.4 1.97 4.35 4.4 4.35h3.54c.88 0 1.59-.71 1.59-1.59V6.35z" />
        </svg>
      )
    case 'MySQL':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#00758F" d="M12 3C6.5 3 2 4.8 2 7v10c0 2.2 4.5 4 10 4s10-1.8 10-4V7c0-2.2-4.5-4-10-4zm0 2c4.4 0 8 1.3 8 2s-3.6 2-8 2-8-1.3-8-2 3.6-2 8-2zm8 12c0 .7-3.6 2-8 2s-8-1.3-8-2v-2.2c1.9 1.3 4.8 2.2 8 2.2s6.1-.9 8-2.2V17z" />
          <ellipse cx="12" cy="7" rx="8" ry="2" fill="#F29111" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#336791" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.8 15.5c-.3.4-.8.6-1.3.6h-4c-.6 0-1.1-.3-1.3-.8L8 14.5c-.2-.4-.2-.9 0-1.3l1.8-3.6c.3-.5.8-.8 1.4-.8h4.6c.8 0 1.5.7 1.5 1.5v6.5c0 .3-.1.5-.5.7zm-2.3-5.5h-2l-1 2h2l1-2z" />
        </svg>
      )
    case 'Firebase':
      return (
        <svg {...shared} viewBox="0 0 24 24">
          <path fill="#FFA000" d="M4.464 19.348 2.019 4.372a.842.842 0 0 1 1.464-.674l4.57 8.563-3.589 7.087z" />
          <path fill="#FFCA28" d="m19.118 19.311-3.633-14.1a.843.843 0 0 0-1.579-.047L10.37 12.39l2.766 5.228 5.982 1.693z" />
          <path fill="#F57C00" d="m10.808 12.165-2.846-5.379a.842.842 0 0 0-1.503.208L3.92 20.312l7.086 3.992a2.02 2.02 0 0 0 1.986 0l7.087-3.992-9.271-8.147z" />
        </svg>
      )
    // Core Competencies
    case 'Front-End Development':
      return <Monitor className={`${className} text-[#38BDF8]`} aria-hidden="true" />
    case 'Project Management':
      return <FolderKanban className={`${className} text-[#F59E0B]`} aria-hidden="true" />
    case 'API Integration':
      return <Network className={`${className} text-[#10B981]`} aria-hidden="true" />
    case 'Real-Time Systems':
      return <Activity className={`${className} text-[#EC4899]`} aria-hidden="true" />
    case 'UI/UX Wireframing':
      return <PenTool className={`${className} text-[#8B5CF6]`} aria-hidden="true" />
    // AI & Development Tools
    case 'AI-Assisted Coding':
      return <Bot className={`${className} text-[#A78BFA]`} aria-hidden="true" />
    case 'Prompt Writing':
      return <PenLine className={`${className} text-[#F43F5E]`} aria-hidden="true" />
    case 'AI-Assisted Debugging':
      return <Bug className={`${className} text-[#EF4444]`} aria-hidden="true" />
    case 'AI-Assisted Research':
      return <Brain className={`${className} text-[#06B6D4]`} aria-hidden="true" />
    default:
      return <Code2 className={`${className} text-[#FBBF24]`} aria-hidden="true" />
  }
}
