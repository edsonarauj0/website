import { NextResponse } from "next/server";
import { PROJECTS } from "@/data/portfolio";

export const revalidate = 1800;

interface GitHubUserResponse {
  login?: string;
  public_repos?: number;
  followers?: number;
}

interface GitHubEvent {
  type?: string;
  created_at?: string;
  repo?: { name?: string };
}

function buildFallbackHeatmap(): number[] {
  return [1, 2, 0, 3, 2, 1, 0, 2, 4, 3, 2, 1, 3, 4];
}

export async function GET() {
  const username = "edsonarauj0";
  const fallback = {
    username,
    publicRepos: Math.max(18, PROJECTS.length),
    recentEvents: 24,
    activityPercent: 72,
    lastRepo: "website-edsonaraujo",
    heatmap: buildFallbackHeatmap(),
    source: "fallback" as const,
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "win7-portfolio-edson",
    };

    const [userRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 1800 },
      }),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=30`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 1800 },
      }),
    ]);

    clearTimeout(timeout);

    if (!userRes.ok) {
      return NextResponse.json(fallback, { status: 200 });
    }

    const userData = (await userRes.json()) as GitHubUserResponse;
    const eventsData = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

    const now = Date.now();
    const dayMs = 86_400_000;
    const buckets = new Array<number>(14).fill(0);

    for (const ev of eventsData) {
      if (!ev.created_at) continue;
      const diffDays = Math.floor((now - new Date(ev.created_at).getTime()) / dayMs);
      if (diffDays >= 0 && diffDays < 14) {
        buckets[13 - diffDays] += 1;
      }
    }

    const totalRecent = eventsData.length;
    const lastRepoFull = eventsData[0]?.repo?.name ?? `${username}/website-edsonaraujo`;
    const lastRepo = lastRepoFull.includes("/") ? lastRepoFull.split("/")[1] : lastRepoFull;
    const activityPercent = Math.min(98, Math.max(22, Math.round((totalRecent / 30) * 100)));
    const hasHeat = buckets.some((v) => v > 0);

    return NextResponse.json(
      {
        username: userData.login ?? username,
        publicRepos: userData.public_repos ?? fallback.publicRepos,
        recentEvents: totalRecent || fallback.recentEvents,
        activityPercent,
        lastRepo,
        heatmap: hasHeat ? buckets : buildFallbackHeatmap(),
        source: "live" as const,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(fallback, { status: 200 });
  }
}
