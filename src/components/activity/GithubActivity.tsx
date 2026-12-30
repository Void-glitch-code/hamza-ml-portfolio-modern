
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Code2,
  Sparkles,
  Code2 as Github,
} from "lucide-react";

import { profile } from "../../content";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

type GitHubProfile = {
  avatar_url: string;
  name: string | null;
  login: string;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
};

type GitHubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo?: {
    name: string;
  };
  payload?: {
    action?: string;
    ref_type?: string;
    commits?: {
      message?: string;
    }[];
  };
};

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

type GitHubOverview = {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  activity: GitHubEvent[];
};

export function GithubActivity() {
  const [data, setData] = useState<GitHubOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubOverview() {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(
          `${API_URL}/api/github/overview`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch GitHub overview");
        }

        const result: GitHubOverview = await response.json();

        setData(result);
      } catch (err) {
        if (
          err instanceof Error &&
          err.name === "AbortError"
        ) {
          return;
        }

        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGitHubOverview();

    return () => controller.abort();
  }, []);

  const events = data?.activity ?? [];
  const repos = data?.repos ?? [];
  const githubProfile = data?.profile;

  const eventLabel = (event: GitHubEvent) =>
    event.type === "PushEvent"
      ? `${event.payload?.commits?.length || 1} commit(s) pushed`
      : event.type === "CreateEvent"
        ? `Created ${event.payload?.ref_type || "repository item"}`
        : event.type === "PullRequestEvent"
          ? `${event.payload?.action || "Updated"} pull request`
          : event.type === "IssuesEvent"
            ? `${event.payload?.action || "Updated"} issue`
            : event.type === "WatchEvent"
              ? "Repository starred"
              : event.type.replace("Event", "");

  return (
    <>
      <div className="github-profile glass">
        <img
          src={
            githubProfile?.avatar_url ||
            "https://github.com/Void-glitch-code.png"
          }
          alt="GitHub profile avatar"
        />

        <div>
          <span className="mono">GITHUB / LIVE PROFILE</span>
          <h3>
            {githubProfile?.name || githubProfile?.login || "Void-glitch-code"}
          </h3>
          <p>
            {githubProfile?.bio ||
              "Code, experiments and project notes."}
          </p>
        </div>

        <div
          className="github-stats mono"
          aria-label="GitHub profile statistics"
        >
          <span>
            <strong>{githubProfile?.public_repos ?? "—"}</strong> REPOS
          </span>
          <span>
            <strong>{githubProfile?.followers ?? "—"}</strong> FOLLOWERS
          </span>
          <span>
            <strong>{githubProfile?.following ?? "—"}</strong> FOLLOWING
          </span>
        </div>

        <a
          className="button button-ghost button-small"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={14} /> VIEW PROFILE <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="activity-columns">
        <div className="activity-panel glass">
          <div className="panel-heading">
            <div>
              <span className="mono">LIVE / PUBLIC EVENTS</span>
              <h3>Recent activity</h3>
            </div>

            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={19} />
            </a>
          </div>

          {loading ? (
            <div className="loading-state">
              <span className="loader" /> Fetching public activity…
            </div>
          ) : error ? (
            <p className="muted-copy">
              GitHub activity is temporarily unavailable.
              Open the profile to see current activity.
            </p>
          ) : events.length === 0 ? (
            <p className="muted-copy">
              No public events returned recently.
            </p>
          ) : (
            <div className="event-list">
              {events.slice(0, 7).map((event) => (
                <div className="event-row" key={event.id}>
                  <span className="event-icon">
                    {event.type === "PushEvent" ? (
                      <Code2 size={14} />
                    ) : event.type === "WatchEvent" ? (
                      <Sparkles size={14} />
                    ) : (
                      <Activity size={14} />
                    )}
                  </span>

                  <div>
                    <strong>{eventLabel(event)}</strong>

                    {event.type === "PushEvent" &&
                      event.payload?.commits?.[0]?.message && (
                        <span className="event-detail">
                          {event.payload.commits[0].message}
                        </span>
                      )}

                    <a
                      href={`https://github.com/${event.repo?.name}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {event.repo?.name}
                    </a>

                    <small>
                      {new Date(event.created_at).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          )}

          <a
            className="inline-link"
            href={`${profile.github}?tab=overview`}
            target="_blank"
            rel="noreferrer"
          >
            OPEN GITHUB PROFILE <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="activity-panel glass">
          <div className="panel-heading">
            <div>
              <span className="mono">RECENTLY UPDATED</span>
              <h3>Repositories</h3>
            </div>

            <Code2 size={20} />
          </div>

          {loading ? (
            <div className="loading-state">
              <span className="loader" /> Loading repositories…
            </div>
          ) : error ? (
            <p className="muted-copy">
              Repository data unavailable.
            </p>
          ) : repos.length === 0 ? (
            <p className="muted-copy">
              No repositories returned.
            </p>
          ) : (
            <div className="repo-list">
              {repos.slice(0, 6).map((repo) => (
                <a
                  className="repo-row"
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <strong>{repo.name}</strong>
                    <small>
                      {repo.description || "No description provided"}
                    </small>
                  </div>

                  <div className="repo-meta">
                    <span className="repo-language">
                      {repo.language || "CODE"}
                    </span>
                    <span className="repo-counts">
                      ★ {repo.stargazers_count} · {repo.forks_count} forks
                    </span>
                    <ArrowUpRight size={12} />
                  </div>
                </a>
              ))}
            </div>
          )}

          <a
            className="inline-link"
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            BROWSE ALL REPOSITORIES <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </>
  );
}
