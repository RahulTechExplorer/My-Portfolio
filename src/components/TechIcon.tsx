import React from 'react'
import {
  siAnaconda,
  siC,
  siCss,
  siGit,
  siGithub,
  siGreensock,
  siHtml5,
  siJavascript,
  siJupyter,
  siMysql,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPython,
  siReact,
  siSqlalchemy,
  type SimpleIcon,
} from 'simple-icons'
import { Code2, FileSpreadsheet } from 'lucide-react'

const ICON_MAP: Record<string, SimpleIcon> = {
  python: siPython,
  javascript: siJavascript,
  html5: siHtml5,
  css: siCss,
  react: siReact,
  mysql: siMysql,
  git: siGit,
  github: siGithub,
  pandas: siPandas,
  numpy: siNumpy,
  greensock: siGreensock,
  jupyter: siJupyter,
  anaconda: siAnaconda,
  sqlalchemy: siSqlalchemy,
  c: siC,
  openjdk: siOpenjdk,
}

interface TechIconProps {
  slug: string
  color?: string
  className?: string
  title?: string
}

/**
 * Renders verified brand SVG logos from Simple Icons, with clean minimal
 * fallbacks for tools removed from Simple Icons (Power BI, Excel, VS Code).
 */
export const TechIcon: React.FC<TechIconProps> = ({
  slug,
  color,
  className = 'h-5 w-5',
  title,
}) => {
  // Power BI recognizable ascending 3-bar icon mark
  if (slug === 'powerbi') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        role="img"
        aria-label={title ?? 'Power BI'}
      >
        <rect x="4" y="12" width="4" height="8" rx="1" fill={color ?? '#F2C811'} opacity="0.6" />
        <rect x="10" y="8" width="4" height="12" rx="1" fill={color ?? '#F2C811'} opacity="0.82" />
        <rect x="16" y="4" width="4" height="16" rx="1" fill={color ?? '#F2C811'} />
      </svg>
    )
  }

  if (slug === 'excel') {
    return (
      <FileSpreadsheet
        className={className}
        style={{ color: color ?? '#21A366' }}
        aria-label={title ?? 'Microsoft Excel'}
      />
    )
  }

  if (slug === 'vscode') {
    return (
      <Code2
        className={className}
        style={{ color: color ?? '#007ACC' }}
        aria-label={title ?? 'VS Code'}
      />
    )
  }

  const icon = ICON_MAP[slug]
  if (!icon) {
    return <Code2 className={className} style={{ color: color ?? '#F58220' }} />
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill={color ?? `#${icon.hex}`}
      className={className}
      role="img"
      aria-label={title ?? icon.title}
    >
      <path d={icon.path} />
    </svg>
  )
}
