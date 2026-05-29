export interface NasaImage {
  title: string;
  description: string;
  imageUrl: string;
  nasaId: string;
  photographer: string;
}

const BASE = "https://images-api.nasa.gov";

export async function fetchPlanetImage(query: string): Promise<NasaImage | null> {
  try {
    const url = `${BASE}/search?q=${encodeURIComponent(query)}&media_type=image&year_start=2000&page_size=8`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) return null;
    const json = await res.json();
    const items: any[] = json?.collection?.items ?? [];
    // pick the best item — prefer ones with a nice preview image
    const item = items.find((i) => i.links?.length && i.data?.[0]?.description) ?? items[0];
    if (!item) return null;
    const data = item.data[0];
    const link = item.links?.find((l: any) => l.rel === "preview" || l.href?.endsWith(".jpg"));
    return {
      title: data.title ?? query,
      description: data.description ?? "",
      imageUrl: link?.href ?? "",
      nasaId: data.nasa_id ?? "",
      photographer: data.photographer ?? "NASA",
    };
  } catch {
    return null;
  }
}

export async function fetchAPOD(): Promise<{ title: string; url: string; explanation: string } | null> {
  try {
    const res = await fetch("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY", {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
