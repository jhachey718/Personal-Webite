import type { Project } from "../content";

export default function ProjectEntry({ project }: { project: Project }) {
  const { title, summary, stack, links, video, writeup } = project;

  return (
    <li className="project">
      <h3 className="project-title">{title}</h3>
      <p className="project-summary">{summary}</p>
      {video && (
        <div className="video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={video.title}
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
      <p className="project-stack">Built with {stack.join(", ")}</p>
      {writeup && (
        <details className="writeup">
          <summary className="writeup-toggle">Read the write-up</summary>
          <dl className="writeup-body">
            <dt>Problem</dt>
            <dd>{writeup.problem}</dd>
            <dt>Approach</dt>
            <dd>{writeup.approach}</dd>
            <dt>Result</dt>
            <dd>{writeup.result}</dd>
            <dt>What I&rsquo;d change</dt>
            <dd>{writeup.change}</dd>
          </dl>
        </details>
      )}
      {links.length > 0 && (
        <ul className="link-row project-links">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
