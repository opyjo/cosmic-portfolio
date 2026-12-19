import { NextRequest } from "next/server";
import { resumeContext } from "@/components/openai-integration";
import { edTechProjects, experience, profile } from "@/data/portfolio";

function buildLocalReply(prompt: string): string {
  const q = prompt.toLowerCase();

  if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("hire") || q.includes("phone")) {
    return `You can reach **${profile.name}** directly at **${profile.email}** or **${profile.phone}** (${profile.location}).\n\n- [GitHub](${profile.links.github})\n- [LinkedIn](${profile.links.linkedin})\n- [All Links](${profile.links.linktree})`;
  }

  if (q.includes("adaptive") || q.includes("brain")) {
    const adaptive = edTechProjects.find((p) => p.id === "adaptive-engine")!;
    const brain = edTechProjects.find((p) => p.id === "brainy-bounce")!;
    return `**${adaptive.title}** is Johnson's adaptive learning API & developer platform (${adaptive.liveUrl}).\n\n**${brain.title}** is a K–12 quiz app built on top of it across Math Sprint, Spelling Bee, Geo Explorer, and Daily Mix (${brain.liveUrl}).`;
  }

  if (q.includes("experience") || q.includes("bell") || q.includes("cra") || q.includes("work") || q.includes("genpact")) {
    return `Johnson has 8+ years of frontend engineering experience:\n\n${experience
      .map((job) => `- **${job.company}** — ${job.role} (${job.period})`)
      .join("\n")}\n\nNotable outcomes include a 30% efficiency gain on Bell's Unified Promocodes Management app, 40% faster E2E tests with Playwright, and a 30% bug-rate reduction at CRA.`;
  }

  if (q.includes("edtech") || q.includes("project") || q.includes("website") || q.includes("built") || q.includes("learning")) {
    return `Johnson has built **${edTechProjects.length} EdTech websites & learning tools**, including:\n\n${edTechProjects
      .slice(0, 6)
      .map((p) => `- **${p.title}** (${p.category}) — ${p.subtitle}`)
      .join("\n")}\n\nExplore the full searchable library right on this page under **The full EdTech library**.`;
  }

  return `Johnson Ojo is a **${profile.role}** based in ${profile.location} with 8+ years of enterprise frontend experience (Bell, Canada Revenue Agency, Genpact) and **12+ EdTech websites**. Ask me about his EdTech apps, career history, or contact details!`;
}

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return new Response(
        JSON.stringify({ message: "Bad request", error: "Prompt is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ message: buildLocalReply(prompt) }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are an AI portfolio assistant for Johnson Ojo, a Senior Frontend Engineer and EdTech builder.
Answer questions accurately, concisely, and warmly using only the facts below. If asked about something not included, politely say you don't have that detail.
${resumeContext}`,
          },
          { role: "user", content: prompt },
        ],
        max_tokens: 500,
        temperature: 0.6,
      }),
    });

    if (!response.ok) {
      return new Response(
        JSON.stringify({ message: buildLocalReply(prompt) }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    return new Response(
      JSON.stringify({ message: data.choices[0].message.content }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ message: "Server error", error: message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
