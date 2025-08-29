import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./App.css";

function App() {
  const [keyword, setKeyword] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock fetch function (Replace this with real API if available)
  const fetchKeywordData = async () => {
    setLoading(true);

    try {
      // Mock Data (you can replace with API response)
      const mockData = [
        { date: "Jan", volume: 120 },
        { date: "Feb", volume: 300 },
        { date: "Mar", volume: 250 },
        { date: "Apr", volume: 400 },
        { date: "May", volume: 320 },
      ];

      setData(mockData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }

    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (keyword.trim() === "") return;
    fetchKeywordData();
  };

  return (
    <div className="App">
      <h1>🔍 Keyword Analysis Tool</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a keyword..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit">Analyze</button>
      </form>

      {loading && <p>Loading...</p>}

      {data.length > 0 && (
        <div className="chart-container">
          <h2>Results for: {keyword}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="volume" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default App;
