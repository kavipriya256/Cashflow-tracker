import React, { useState } from "react";
import axios from "axios";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip,Cell,
  CartesianGrid, PieChart, Pie, LineChart, Line
} from "recharts";

const AnalysisPage = () => {

  const COLORS = [
  "#FFB6C1", // pink
  "#FFD700", // gold
  "#87CEFA", // sky blue
  "#90EE90", // light green
  "#FFA07A", // salmon
  "#BA55D3"  // purple
];

  const [type, setType] = useState("EXPENSE");
  const [category, setCategory] = useState("");
  const [chartType, setChartType] = useState("bar");

  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-12-31");

  const [data, setData] = useState([]);

  const userId = localStorage.getItem("userId");
  const fetchData = () => {
    console.log("Clicked");

    axios.get(`http://localhost:8080/fin/chart?userid=${userId}`, {
      params: {
        type: type,
        startDate: startDate,
        endDate: endDate,
        category: category || null
      }
    })
    .then(res => {console.log(res.data); setData(res.data)})
    .catch(err => console.log(err));

  };

  return (
    <div style={{ padding: 20 }} className="d-flex">

      <div style={{ width: 400, marginRight: 80 }}>
      {/* TYPE */}
      <div>
        <label>Type: </label>
        <select className="dark-ip" onChange={e => setType(e.target.value)}>
          <option value="EXPENSE">Expense</option>
          <option value="INCOME">Income</option>
        </select>
      </div><br/>

      {/* CATEGORY */}
      <div>
        <label>Category: </label>
        <select className="dark-ip" onChange={e => setCategory(e.target.value)}>
          <option value="">All</option>
          <option value="Others">Others</option>
          <option value="Salary">Salary</option>
          <option value="Asset">Asset</option>
          <option value="Shopping">Shopping</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Education & Works">Education & Works</option>
        </select>
      </div><br/>

      {/* CHART TYPE */}
      <div>
        <label>Chart: </label>
        <select className="dark-ip" onChange={e => setChartType(e.target.value)}>
          <option value="bar">Bar</option>
          <option value="pie">Pie</option>
          <option value="line">Line</option>
        </select>
      </div><br/>

      {/* DATE */}
      <div>
        <label>Start Date: </label>
        <input
          className="dark-ip"
          type="date"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
        /><br/><br/>

        <label> End Date: </label>
        <input
          className="dark-ip"
          type="date"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
        />
      </div>

      <br />

      <button className="btn btn-outline-light btn-chart" onClick={fetchData}>Generate Chart</button>

      <br /><br />
      </div>

    <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>

    {data.length === 0 && (
        <p style={{ color: "peachpuff" }}>No chart generated</p>
      )}

  {chartType === "bar" && data.length > 0 && (
    <BarChart width={800} height={400} data={data} margin={{ top: 20, right: 30, left: 50, bottom: 20 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="total" fill="#8884d8" >
        {data.map((entry, index) => (
          <Cell
          key={`cell-${index}`}
          fill={COLORS[index % COLORS.length]}
          />
        ))}
      </Bar>
    </BarChart>
  )}

  {chartType === "pie" && data.length > 0 && (
    <PieChart width={400} height={400} margin={{ top: 20, right: 30, left: 50, bottom: 20 }}>
      <Pie
        data={data}
        dataKey="total"
        nameKey="month"
        outerRadius={150}
      >
      {data.map((entry, index) => (
        <Cell
          key={`cell-${index}`}
          fill={COLORS[index % COLORS.length]}
        />
      ))}
    </Pie>
      <Tooltip />
    </PieChart>
  )}

  {chartType === "line" && data.length > 0 && (
    <LineChart width={700} height={350} data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="total" stroke="#82ca9d" />
    </LineChart>
  )}

      </div>
    </div>
  );
};

export default AnalysisPage;