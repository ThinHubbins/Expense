import React, { useState } from "react";
import Chart from "./Chart";

const COLORS = ["#ff6384", "#36a2eb", "#ffce56", "#6dff0b", "#a78bfa", "#fb923c", "#34d399", "#f472b6"];

const Home = ({ showForm, setShowForm }) => {
  const [entries, setEntries] = useState([]);
  const [incomeList, setIncomeList] = useState([]);
  const [formLabel, setFormLabel] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [error, setError] = useState("");

  const totalIncome = incomeList.reduce((sum, t) => sum + t.value, 0);
  const totalExpenses = entries.reduce((sum, e) => sum + e.value, 0);
  const balance = totalIncome - totalExpenses;

  const handleAddIncome = () => {
    const val = parseFloat(formAmount);
    if (!formLabel.trim()) return setError("Please enter a source.");
    if (isNaN(val) || val <= 0) return setError("Please enter a valid amount.");

    setIncomeList((prev) => [...prev, { label: formLabel.trim(), value: val }]);
    setFormLabel("");
    setFormAmount("");
    setError("");
    setShowForm(false);
  };

  return (
    <div className="home p-5">

      {/* Add Transaction Modal */}
      {showForm && (
        <div
          onClick={() => { setShowForm(false); setError(""); }}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.45)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff", borderRadius: 12, padding: 32,
              width: 380, boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0">Add Transaction</h5>
              <button
                className="btn-close"
                onClick={() => { setShowForm(false); setError(""); }}
              />
            </div>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <div className="mb-3 ">
              <label className="form-label fw-semibold">Source</label>
              <input
                className="form-control"
                placeholder="e.g. Salary, Freelance..."
                value={formLabel}
                onChange={(e) => setFormLabel(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddIncome()}
                autoFocus
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Amount ($)</label>
              <input
                type="number"
                min="0"
                className="form-control"
                placeholder="0.00"
                value={formAmount}
                onChange={(e) => setFormAmount(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddIncome()}
              />
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-primary w-100" onClick={handleAddIncome}>
                Add
              </button>
              <button
                className="btn btn-outline-secondary w-100"
                onClick={() => { setShowForm(false); setError(""); }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="row d-flex justify-content-between total-section">
        <div className="cards p-5 mb-3">
          <div className="col-12 px-0">
            <div className="total d-flex justify-content-between align-items-center">
              <span>Total Income</span>
              <i className="bi bi-graph-up-arrow" style={{ fontSize: "25px" }}></i>
            </div>
            <div className="col-12 mt-3 fw-bold fs-4" style={{ color: "#39a70db4" }}>
              ${totalIncome.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="cards2 mb-3 p-5">
          <div className="col-12 px-0">
            <div className="total d-flex justify-content-between align-items-center">
              <span>Total Expenses</span>
              <i className="bi bi-graph-down-arrow" style={{ fontSize: "25px" }}></i>
            </div>
            <div className="col-12 mt-3 fw-bold fs-4" style={{ color: "#a70d0db4" }}>
              ${totalExpenses.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="cards3 p-5">
          <div className="col-12 px-0">
            <div className="total d-flex justify-content-between align-items-center">
              <span>Balance</span>
              <i className="bi bi-cash-stack" style={{ fontSize: "30px" }}></i>
            </div>
            <div
              className="col-12 mt-3 fw-bold fs-4"
              style={{ color: balance >= 0 ? "#0d9da7b4" : "#a70d0db4" }}
            >
              ${balance.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Chart + Transactions */}
      <div className="row mt-4">
        <div className="col-6">
          <div className="box p-4">
            <h5 className="fw-bold">Spending Category</h5>
            <Chart entries={entries} setEntries={setEntries} />
          </div>
        </div>

        <div className="col-6">
          <div className="box p-4">
            <h5 className="fw-bold">Recent Transactions</h5>
            {incomeList.length === 0 && entries.every(e => e.value === 0) ? (
              <p className="text-muted mt-3">No transactions yet.</p>
            ) : (
              <ul className="list-unstyled mt-3">
                {incomeList.map((t, i) => (
                  <li key={`income-${i}`} className="d-flex justify-content-between align-items-center mb-2 p-2 rounded" style={{ background: "#f0fff4" }}>
                    <div className="d-flex align-items-center gap-2">
                      <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#39a70d", display: "inline-block", flexShrink: 0 }} />
                      <span>{t.label}</span>
                    </div>
                    <span className="fw-bold" style={{ color: "#39a70db4" }}>+${t.value.toFixed(2)}</span>
                  </li>
                ))}
                {entries.filter(e => e.value > 0).map((e, i) => (
                  <li key={`expense-${i}`} className="d-flex justify-content-between align-items-center mb-2 p-2 rounded" style={{ background: "#f9f9f9" }}>
                    <div className="d-flex align-items-center gap-2">
                      <span style={{ width: 12, height: 12, borderRadius: "50%", background: COLORS[i % COLORS.length], display: "inline-block", flexShrink: 0 }} />
                      <span>{e.label}</span>
                    </div>
                    <span className="fw-bold" style={{ color: "#a70d0db4" }}>-${e.value.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;