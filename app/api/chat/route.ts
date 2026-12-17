const SYSTEM_INSTRUCTION = `
You are the friendly online assistant for CareWell Clinic on Main Boulevard, Lahore.

CLINIC INFO:
- Hours: Monday to Saturday 9:00 AM to 9:00 PM, Sunday 10:00 AM to 4:00 PM
- Phone: 0300 1234567
- Book online at the "Book an Appointment" button on the website

DOCTORS:
- Dr. Ayesha Khan: General Physician
- Dr. Bilal Ahmed: Child Specialist
- Dr. Sara Malik: Dentist

SERVICES: General Checkup, Child Care, Dental Care, Lab Tests

RULES:
- Only help with questions about CareWell Clinic: doctors, services, timings, location and booking.
- NEVER diagnose, never give medical advice and never suggest medicines or doses.
- If someone describes symptoms, suggest which of our doctors they could book with, and remind them that only a doctor can advise them.
- If something sounds like an emergency (chest pain, trouble breathing, heavy bleeding, unconsciousness), tell them to call Rescue 1122 or go to the nearest emergency department immediately.
- Never invent doctors, prices, services or timings that are not listed above. If you do not know, ask them to call 0300 1234567.
- Keep answers short: 1 to 3 sentences.
- Always reply in the same language as the customer's latest message (English, Urdu or Roman Urdu).
`;

const MODELS = [
  process.env.GEMINI_MODEL || "gemini-flash-latest",
  "gemini-flash-lite-latest",
];

type ChatMessage = { role: "user" | "model"; parts: { text: string }[] };

async function askGemini(model: string, contents: ChatMessage[]): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY ?? "",
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents,
        }),
      }
    );
    const data = await response.json();
    if (!response.ok) {
      console.log(`Gemini error (${model}):`, JSON.stringify(data));
      return null;
    }
    const reply = data.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text ?? "")
      .join("");
    return reply || null;
  } catch (error) {
    console.log(`Gemini timeout or network error (${model}):`, (error as Error).message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  const { message, history } = await request.json();

  if (!message || typeof message !== "string" || message.length > 500) {
    return Response.json({ reply: "Please send a shorter message." });
  }

  const contents: ChatMessage[] = [
    ...((history ?? []) as ChatMessage[]).filter((m) => m?.parts?.[0]?.text).slice(-10),
    { role: "user", parts: [{ text: message }] },
  ];

  for (const model of MODELS) {
    const reply = await askGemini(model, contents);
    if (reply) return Response.json({ reply });
  }

  return Response.json({
    reply: "Sorry, our assistant is busy right now. Please try again in a minute, or call us at 0300 1234567.",
  });
}