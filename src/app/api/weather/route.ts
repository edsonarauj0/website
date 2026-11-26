import { NextResponse } from "next/server";

export const revalidate = 1800;

interface OpenMeteoResponse {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
    is_day?: number;
  };
  daily?: {
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
  };
}

function describeWeatherCode(code: number): { label: string; icon: "sun" | "partly" | "cloud" | "rain" | "storm" } {
  if (code === 0) return { label: "Céu limpo", icon: "sun" };
  if (code <= 2) return { label: "Parcialmente nublado", icon: "partly" };
  if (code === 3 || code === 45 || code === 48) return { label: "Nublado", icon: "cloud" };
  if (code >= 95) return { label: "Tempestade", icon: "storm" };
  return { label: "Chuva leve", icon: "rain" };
}

export async function GET() {
  const fallback = {
    city: "Santos, SP",
    temp: 26,
    min: 21,
    max: 29,
    condition: "Parcialmente nublado",
    icon: "partly" as const,
    isDay: true,
    source: "fallback" as const,
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=-23.9608&longitude=-46.3336&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FSao_Paulo&forecast_days=1",
      {
        signal: controller.signal,
        next: { revalidate: 1800 },
      }
    );
    clearTimeout(timeout);

    if (!res.ok) {
      return NextResponse.json(fallback, { status: 200 });
    }

    const data = (await res.json()) as OpenMeteoResponse;
    const temp = data.current?.temperature_2m;
    const code = data.current?.weather_code ?? 1;
    const isDay = (data.current?.is_day ?? 1) === 1;
    const max = data.daily?.temperature_2m_max?.[0];
    const min = data.daily?.temperature_2m_min?.[0];

    if (typeof temp !== "number") {
      return NextResponse.json(fallback, { status: 200 });
    }

    const mapped = describeWeatherCode(code);

    return NextResponse.json(
      {
        city: "Santos, SP",
        temp: Math.round(temp),
        min: typeof min === "number" ? Math.round(min) : fallback.min,
        max: typeof max === "number" ? Math.round(max) : fallback.max,
        condition: mapped.label,
        icon: mapped.icon,
        isDay,
        source: "live" as const,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(fallback, { status: 200 });
  }
}
