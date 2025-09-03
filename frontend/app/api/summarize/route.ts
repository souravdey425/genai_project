// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req: NextRequest) {
//   const backend = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";
//   const body = await req.json();

//   try {
//     const r = await fetch(`${backend}/summarize`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(body),
//     });

//     if (!r.ok) {
//       return NextResponse.json({ summary: "Error from backend" }, { status: r.status });
//     }

//     const j = await r.json();
//     return NextResponse.json(j);
//   } catch (error: any) {
//     return NextResponse.json({ summary: `Error: ${error.message}` }, { status: 500 });
//   }
// }
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";
  const body = await req.json();

  try {
    const r = await fetch(`${backend}/summarize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!r.ok) {
      return NextResponse.json({ summary: "Error from backend" }, { status: r.status });
    }

    const j = await r.json();
    return NextResponse.json(j);
  } catch (error: any) {
    return NextResponse.json({ summary: `Error: ${error.message}` }, { status: 500 });
  }
}
