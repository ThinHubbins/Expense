import React, { useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const COLORS = ["#ff6384","#36a2eb","#ffce56","#6dff0bb9","#a78bfa","#fb923c","#34d399","#f472b6"];

const Chart = ({ entries, setEntries }) => {
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState("");

  const handleAdd = () => {
    const val = parseFloat(newValue);
    if (!newLabel.trim() || isNaN(val) || val <= 0) return;
    setEntries([...entries, { label: newLabel.trim(), value: val }]);
    setNewLabel("");
    setNewValue("");
  };

  const handleRemove = (i) => setEntries(entries.filter((_, idx) => idx !== i));

  const handleChange = (i, field, val) => {
    const updated = [...entries];
    updated[i] = { ...updated[i], [field]: field === "value" ? parseFloat(val) || 0 : val };
    setEntries(updated);
  };

  const data = {
    labels: entries.map((e) => e.label),
    datasets: [{
      label: "Expenses",
      data: entries.map((e) => e.value),
      backgroundColor: entries.map((_, i) => COLORS[i % COLORS.length]),
      borderWidth: 1,
    }],
  };

  const options = {
    plugins: {
      datalabels: {
        color: "#fff",
        anchor: "end",
        align: "start",
        offset: 10,
        font: { weight: "bold", size: 14 },
        formatter: (value) => `$${value}`,
      },
      legend: { position: "bottom", labels: { font: { size: 14, weight: "bold" } } },
      tooltip: { callbacks: { label: (item) => `$${item.raw}` } },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div>
      {/* Pie Chart */}
      <div style={{ height: 300 }}>
        {entries.length > 0 ? (
          <Pie data={data} options={options} />
        ) : (
          <p className="text-muted text-center mt-5">Add an entry to see the chart.</p>
        )}
      </div>

      {/* Editable entries */}
      <div className="mt-3">
        {entries.map((e, i) => (
          <div key={i} className="d-flex align-items-center gap-2 mb-2">
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: COLORS[i % COLORS.length], flexShrink: 0, display: "inline-block" }} />
            <input
              value={e.label}
              onChange={(ev) => handleChange(i, "label", ev.target.value)}
              className="form-control form-control-sm"
            />
            <input
              type="number"
              value={e.value}
              onChange={(ev) => handleChange(i, "value", ev.target.value)}
              className="form-control form-control-sm"
              style={{ width: 90 }}
            />
            <button onClick={() => handleRemove(i)} className="btn btn-sm btn-danger">✕</button>
          </div>
        ))}
      </div>

      {/* Add new entry */}
      <div className="d-flex gap-2 mt-3">
        <input
          placeholder="Category"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          className="form-control form-control-sm"
        />
        <input
          type="number"
          placeholder="Amount"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          className="form-control form-control-sm"
          style={{ width: 100 }}
        />
        <button onClick={handleAdd} className="btn btn-sm btn-primary">+ Add</button>
      </div>
    </div>
  );
};

export default Chart;