import React, { useState } from "react";

export default function App() {
  const [profile, setProfile] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getRecommendations(e) {
    e.preventDefault();
    setLoading(true);
    setResults([]);
    try {
      const res = await fetch("http://localhost:8000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, top_k: 5 }),
      });
      const data = await res.json();
      setResults(data.results);
    } catch (err) {
      alert("Error fetching recommendations");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-center mb-4">
          Internship Recommendation Engine
        </h1>
        <form onSubmit={getRecommendations} className="space-y-4">
          <textarea
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-400"
            placeholder="Describe your skills, experience, or interests (e.g., Python, ML, Data Science)"
            rows="4"
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-xl hover:bg-blue-700"
          >
            {loading ? "Finding..." : "Get Recommendations"}
          </button>
        </form>

        {results.length > 0 && (
          <div className="mt-6 space-y-3">
            <h2 className="text-lg font-semibold">Top Matches</h2>
            {results.map((job) => (
              <div
                key={job.id}
                className="border rounded-xl p-3 shadow-sm hover:shadow-md"
              >
                <h3 className="text-md font-bold">{job.title}</h3>
                <p className="text-sm text-gray-600">{job.company} — {job.location}</p>
                <p className="text-sm mt-1">{job.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Relevance: {Math.round(job.score * 100)}%
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
