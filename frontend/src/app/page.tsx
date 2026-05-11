async function helloWorld(name: string = "World"): Promise<string> {
  try {
    const res = await fetch(
      `http://localhost:8000/api/hello?name=${encodeURIComponent(name)}`,
      { cache: "no-store" },
    );
    if (!res.ok) return `Hello, ${name}!`;
    const data = (await res.json()) as { message: string };
    return data.message;
  } catch {
    return `Hello, ${name}!`;
  }
}

async function getHealth() {
  try {
    const res = await fetch("http://localhost:8000/api/health", {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as { status: string };
  } catch {
    return null;
  }
}

export default async function Home({
  searchParams,
}: {
  searchParams: { name?: string };
}) {
  const name = searchParams.name?.trim() || "World";
  const [hello, health] = await Promise.all([helloWorld(name), getHealth()]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold">Next.js + FastAPI</h1>
      <p className="text-2xl">{hello}</p>

      <form
        action="/"
        method="get"
        className="flex w-full max-w-md items-center gap-2"
      >
        <input
          type="text"
          name="name"
          defaultValue={name}
          placeholder="Your name"
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 focus:border-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
        >
          Call /api/hello
        </button>
      </form>

      <p className="text-slate-600">
        Backend status:{" "}
        <span className="font-mono">
          {health ? health.status : "unreachable"}
        </span>
      </p>
      <a
        href="/api/health"
        className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
      >
        Call /api/health (proxied)
      </a>
    </main>
  );
}
