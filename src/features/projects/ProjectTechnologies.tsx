import { SkillIcon } from '../../components/SkillIcon'

export function ProjectTechnologies({ stack }: { stack: string[] }) {
  return (
    <ul className="project-technologies" aria-label="Technology stack">
      {stack.map((name) => (
        <li key={name}>
          <button type="button" className="project-technology" aria-label={name} onClick={(event) => event.currentTarget.focus()}>
            <SkillIcon name={name} className="size-6 shrink-0" />
            <span className="project-technology-name" aria-hidden="true">{name}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
