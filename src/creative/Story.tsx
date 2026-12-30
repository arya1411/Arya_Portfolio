import { Panel } from './Panel'
import { portfolio } from '../data/portfolio'

export function Story() {
  return (
    <main id="story" className="comic-wrap page story" tabIndex={-1}>
      <Panel className="blue">
        <span className="cap">Case study · In progress</span>
        <h1>Code Sentinel</h1>
        <p>AI-powered code review for GitHub.</p>
      </Panel>
      <Panel>
        <h2>The problem</h2>
        <p className="bubble">
          Review feedback arrives late, repeats across pull requests and misses
          the context of the repository.
        </p>
      </Panel>
      <Panel>
        <h2>The idea</h2>
        <p>
          Review a change with the <b>whole codebase</b> in mind, not only the
          diff, and show the <b>file and line</b> behind each point so you can
          check the reasoning.
        </p>
        <p>
          <small>This is the goal. Codebase search is still being built.</small>
        </p>
      </Panel>
      <Panel>
        <h2>How it fits together</h2>
        <ol className="flow">
          <li>
            Sign in with GitHub<small>Built</small>
          </li>
          <li>
            Webhooks via Octokit<small>Built</small>
          </li>
          <li className="wip">
            Index the codebase (RAG + Pinecone)<small>Building now</small>
          </li>
          <li className="wip">
            AI review and risk score<small>Planned</small>
          </li>
          <li>
            Dashboard<small>Built</small>
          </li>
        </ol>
      </Panel>
      <Panel>
        <h2>The AI plan</h2>
        <ul className="list">
          <li>Groq (Llama 3.3 70B) for risk scoring</li>
          <li>Gemini 2.5 Flash for the chatbot and docs</li>
          <li>OpenRouter as a fallback</li>
          <li>One provider layer, so models can be swapped</li>
        </ul>
      </Panel>
      <Panel>
        <h2>What comes next</h2>
        <ul className="list">
          <li>Commit and pull request risk scoring</li>
          <li>Repo health charts</li>
          <li>AI-written Markdown docs</li>
          <li>A chatbot for your repository</li>
        </ul>
      </Panel>
      <Panel>
        <h2>To be continued...</h2>
        <p className="actions">
          <a className="btn yellow" href="/creative#projects">
            Back to projects
          </a>
          <a
            className="btn"
            href={portfolio.contact.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </p>
      </Panel>
    </main>
  )
}
