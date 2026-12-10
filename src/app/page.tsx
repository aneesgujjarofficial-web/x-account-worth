"use client";

import { useState } from "react";

interface Profile {
  followers: number;
  verified: boolean;
  name: string;
  username: string;
}

const niches: Record<string, { cpm: number }> = {
  General: { cpm: 5 },
  Tech: { cpm: 8 },
  Finance: { cpm: 12 },
  Crypto: { cpm: 15 },
  Lifestyle: { cpm: 6 },
  Entertainment: { cpm: 7 },
  Sports: { cpm: 9 },
  News: { cpm: 10 },
};

export default function Home() {
  const [username, setUsername] = useState("");
  const [niche, setNiche] = useState("General");
  const [avgViews, setAvgViews] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const calculate = (p: Profile) => {
    const followers = p.followers || 0;
    const views = avgViews ? Number(avgViews) : Math.round(followers * 0.12);
    const baseCpm = niches[niche].cpm;
    const verifiedMultiplier = p.verified ? 1.8 : 1;
    const postValue = (views / 1000) * baseCpm * verifiedMultiplier;
    const monthly = postValue * 8;
    const worth = monthly * 12 * 2.5;

    return {
      postValue: Math.round(postValue),
      monthly: Math.round(monthly),
      worth: Math.round(worth),
      views,
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`/api/worth?username=${encodeURIComponent(username)}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to fetch");

      const calc = calculate(data);
      setResult({ ...data, ...calc });
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">X Account Worth</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username (without @)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700"
            required
          />

          <select
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700"
          >
            {Object.keys(niches).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Avg views per post (optional)"
            value={avgViews}
            onChange={(e) => setAvgViews(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 bg-blue-600 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Calculating..." : "Calculate Worth"}
          </button>
        </form>

        {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

        {result && (
          <div className="mt-8 p-6 bg-gray-900 rounded-xl text-center">
            <h2 className="text-2xl font-bold">@{result.username}</h2>
            <p className="text-gray-400">{result.name}</p>
            <p className="mt-2">{result.followers.toLocaleString()} followers</p>
            <p className="text-4xl font-bold text-green-400 mt-4">
              ${result.worth.toLocaleString()}
            </p>
            <p className="text-sm text-gray-400">Estimated Account Worth</p>
            <div className="mt-4 text-sm text-gray-300">
              <p>Post Value: ${result.postValue}</p>
              <p>Monthly: ${result.monthly}</p>
              <p>Est. Views: {result.views.toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
