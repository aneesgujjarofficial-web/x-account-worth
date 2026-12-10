import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get("username")?.replace("@", "").trim();

  if (!username) {
    return NextResponse.json({ error: "Username required" }, { status: 400 });
  }

  try {
    const res = await fetch(`https://api.fxtwitter.com/2/profile/${username}`, {
      headers: {
        "User-Agent": "XAccountWorthApp/1.0",
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Account not found" }, { status: 404 });
    }

    const data = await res.json();
    const user = data.user || data;

    return NextResponse.json({
      username: user.screen_name || username,
      name: user.name || username,
      followers: user.followers_count || user.followers || 0,
      verified: user.verified || false,
    });
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch account" }, { status: 500 });
  }
}
