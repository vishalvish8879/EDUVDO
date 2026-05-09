
import PageLayout from "../components/PageLayout";
import { saveHistoryItem, subscribeHistory, clearAllHistory } from "../services/calculatorHistory";
import { auth } from "../lib/firebase";
import React, { useState, useEffect } from "react";



const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [history, setHistory] = useState([]);

  const [isScientific, setIsScientific] = useState(false);
  const [angleMode, setAngleMode] = useState("deg"); // deg or rad

  useEffect(() => {
    const unsubAuth = auth.onAuthStateChanged((user) => {
      if (!user) return;

      const unsubHistory = subscribeHistory(setHistory);
      return () => unsubHistory();
    });

    return () => unsubAuth();
  }, []);


  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setWaitingForNewValue(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case "+":
        return prev + current;
      case "-":
        return prev - current;
      case "×":
        return prev * current;
      case "÷":
        return prev / current;
      case "%":
        return (prev / 100) * current;
      default:
        return current;
    }
  };



  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
    }
  };

  const toggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handleEquals = async () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      const historyItem = `${previousValue} ${operation} ${currentValue} = ${result}`;

      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);

      if (auth.currentUser) await saveHistoryItem(historyItem);
    }
  };

  const handleScientificFunction = async (func) => {
    const value = parseFloat(display);
    let result;

    switch (func) {
      case "sin": result = Math.sin(angleMode === "deg" ? (value * Math.PI) / 180 : value); break;
      case "cos": result = Math.cos(angleMode === "deg" ? (value * Math.PI) / 180 : value); break;
      case "tan": result = Math.tan(angleMode === "deg" ? (value * Math.PI) / 180 : value); break;
      case "sqrt": result = Math.sqrt(value); break;
      case "pow2": result = value * value; break;
      case "pow3": result = value * value * value; break;
      case "log": result = Math.log10(value); break;
      case "ln": result = Math.log(value); break;
      case "factorial": result = factorial(value); break;
      case "pi": result = Math.PI; break;
      case "e": result = Math.E; break;
      case "1/x": result = 1 / value; break;
      default: result = value;
    }

    const historyItem = `${func}(${value}) = ${result.toFixed(6)}`;
    setDisplay(String(result));
    setWaitingForNewValue(true);

    if (auth.currentUser) await saveHistoryItem(historyItem);
  };

  const factorial = (n) => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const buttonStyle = (bgColor = colors.orange) => ({
    padding: "16px",
    borderRadius: 10,
    border: "none",
    background: bgColor,
    color: bgColor === colors.orange || bgColor === "#ef4444" ? colors.dark : "white",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s",
  });

  const handleButtonHover = (e) => {
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow = `0 8px 20px rgba(249,115,22,0.4)`;
  };

  const handleButtonLeave = (e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "none";
  };

  return (
    <PageLayout>
      <div style={{ background: colors.dark, borderRadius: 16, padding: 0, overflow: "hidden", minHeight: "calc(100vh - 200px)" }}>
        {/* Header Banner */}
        <div
          style={{
            background: `linear-gradient(135deg, rgba(17,24,39,0.95), rgba(30,41,59,0.95))`,
            borderBottom: `2px solid ${colors.orange}`,
            padding: "40px 32px",
            textAlign: "center",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: colors.orange, marginBottom: 8 }}>
              {isScientific ? "🔬 Scientific Calculator" : "🧮 Smart Calculator"}
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: "#d1d5db", maxWidth: 500 }}>
              {isScientific ? "Advanced arithmetic, trigonometry & statistics" : "Fast and accurate calculations for all your mathematical needs"}
            </p>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => setIsScientific(!isScientific)}
              style={{
                padding: "10px 20px",
                borderRadius: 8,
                border: `2px solid ${colors.orange}`,
                background: isScientific ? colors.orange : "transparent",
                color: isScientific ? colors.dark : colors.orange,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {isScientific ? "Basic" : "Scientific"}
            </button>

            {isScientific && (
              <button
                onClick={() => setAngleMode(angleMode === "deg" ? "rad" : "deg")}
                style={{
                  padding: "10px 20px",
                  borderRadius: 8,
                  border: `2px solid ${colors.yellow}`,
                  background: angleMode === "deg" ? colors.yellow : "transparent",
                  color: angleMode === "deg" ? colors.dark : colors.yellow,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {angleMode === "deg" ? "°DEG" : "RAD"}
              </button>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div style={{ padding: "32px", display: "grid", gridTemplateColumns: isScientific ? "1fr 1.5fr 1fr" : "1fr 1fr", gap: 32, maxWidth: isScientific ? 1200 : 1000, margin: "0 auto" }}>
          {/* Calculator */}
          <div>
            {/* Display */}
            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 12,
                padding: 24,
                marginBottom: 24,
                textAlign: "right",
                border: `1px solid rgba(249,115,22,0.2)`,
              }}
            >
              <div style={{ fontSize: 12, color: colors.grayText, marginBottom: 8 }}>
                {operation && previousValue !== null ? `${previousValue} ${operation}` : ""}
              </div>
              <div style={{ fontSize: 48, fontWeight: 700, color: colors.orange, wordBreak: "break-all", lineHeight: 1.2 }}>
                {display}
              </div>
            </div>

            {/* Calculator Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {/* Row 1 */}
              <button
                onClick={handleClear}
                style={{ ...buttonStyle("#ef4444"), gridColumn: "span 2" }}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                🗑️ AC
              </button>
              <button
                onClick={handleBackspace}
                style={buttonStyle("rgba(249,115,22,0.7)")}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                ⌫
              </button>
              <button
                onClick={() => handleOperation("÷")}
                style={buttonStyle(colors.yellow)}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                ÷
              </button>

              {/* Row 2 */}
              <button onClick={() => handleNumber(7)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                7
              </button>
              <button onClick={() => handleNumber(8)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                8
              </button>
              <button onClick={() => handleNumber(9)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                9
              </button>
              <button
                onClick={() => handleOperation("×")}
                style={buttonStyle(colors.yellow)}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                ×
              </button>

              {/* Row 3 */}
              <button onClick={() => handleNumber(4)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                4
              </button>
              <button onClick={() => handleNumber(5)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                5
              </button>
              <button onClick={() => handleNumber(6)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                6
              </button>
              <button
                onClick={() => handleOperation("-")}
                style={buttonStyle(colors.yellow)}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                −
              </button>

              {/* Row 4 */}
              <button onClick={() => handleNumber(1)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                1
              </button>
              <button onClick={() => handleNumber(2)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                2
              </button>
              <button onClick={() => handleNumber(3)} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                3
              </button>
              <button
                onClick={() => handleOperation("+")}
                style={buttonStyle(colors.yellow)}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                +
              </button>

              {/* Row 5 */}
              <button
                onClick={() => handleNumber(0)}
                style={{ ...buttonStyle("rgba(249,115,22,0.7)"), gridColumn: "span 2" }}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                0
              </button>
              <button onClick={handleDecimal} style={buttonStyle("rgba(249,115,22,0.7)")} onMouseEnter={handleButtonHover} onMouseLeave={handleButtonLeave}>
                .
              </button>
              <button
                onClick={handleEquals}
                style={buttonStyle(colors.orange)}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                =
              </button>

              {/* Row 6 */}
              <button
                onClick={() => handleOperation("%")}
                style={{ ...buttonStyle(colors.yellow), gridColumn: "span 2" }}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                %
              </button>
              <button
                onClick={toggleSign}
                style={{ ...buttonStyle("rgba(249,115,22,0.7)"), gridColumn: "span 2" }}
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
              >
                +/−
              </button>
            </div>
          </div>

          {/* Scientific Panel */}
          {isScientific && (
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 20 }}>🔬 Advanced Functions</h2>

              <div style={{ display: "grid", gap: 12 }}>
                {/* Trigonometry */}
                <div style={{ padding: 16, borderRadius: 12, background: "rgba(249,115,22,0.08)", border: `1px solid rgba(249,115,22,0.2)` }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: colors.orange, marginBottom: 10 }}>📐 Trigonometry</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <button
                      onClick={() => handleScientificFunction("sin")}
                      style={buttonStyle("rgba(249,115,22,0.7)")}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      sin
                    </button>
                    <button
                      onClick={() => handleScientificFunction("cos")}
                      style={buttonStyle("rgba(249,115,22,0.7)")}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      cos
                    </button>
                    <button
                      onClick={() => handleScientificFunction("tan")}
                      style={buttonStyle("rgba(249,115,22,0.7)")}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      tan
                    </button>
                    <button
                      onClick={() => handleScientificFunction("pi")}
                      style={buttonStyle(colors.yellow)}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      π
                    </button>
                  </div>
                </div>

                {/* Powers & Roots */}
                <div style={{ padding: 16, borderRadius: 12, background: "rgba(250,204,21,0.08)", border: `1px solid rgba(250,204,21,0.2)` }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: colors.yellow, marginBottom: 10 }}>⚡ Powers & Roots</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <button
                      onClick={() => handleScientificFunction("sqrt")}
                      style={buttonStyle(colors.yellow)}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      √x
                    </button>
                    <button
                      onClick={() => handleScientificFunction("pow2")}
                      style={buttonStyle(colors.yellow)}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      x²
                    </button>
                    <button
                      onClick={() => handleScientificFunction("pow3")}
                      style={buttonStyle(colors.yellow)}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      x³
                    </button>
                    <button
                      onClick={() => handleScientificFunction("1/x")}
                      style={buttonStyle(colors.yellow)}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      1/x
                    </button>
                  </div>
                </div>

                {/* Logarithms */}
                <div style={{ padding: 16, borderRadius: 12, background: "rgba(239,68,68,0.08)", border: `1px solid rgba(239,68,68,0.2)` }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#ef4444", marginBottom: 10 }}>📊 Logarithms</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <button
                      onClick={() => handleScientificFunction("log")}
                      style={buttonStyle("rgba(239,68,68,0.7)")}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      log₁₀
                    </button>
                    <button
                      onClick={() => handleScientificFunction("ln")}
                      style={buttonStyle("rgba(239,68,68,0.7)")}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      ln
                    </button>
                    <button
                      onClick={() => handleScientificFunction("e")}
                      style={buttonStyle("rgba(239,68,68,0.7)")}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      e
                    </button>
                    <button
                      onClick={() => handleScientificFunction("factorial")}
                      style={buttonStyle("rgba(239,68,68,0.7)")}
                      onMouseEnter={handleButtonHover}
                      onMouseLeave={handleButtonLeave}
                    >
                      n!
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: 12, borderRadius: 10, background: "rgba(249,115,22,0.1)", border: `1px solid rgba(249,115,22,0.2)` }}>
                  <div style={{ fontSize: 11, color: colors.grayText, lineHeight: 1.5 }}>
                    💡 Angle Mode: <strong>{angleMode === "deg" ? "Degrees" : "Radians"}</strong><br />
                    Toggle angle mode using the button in header
                  </div>
                </div>
              </div>
            </div>
          )}
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 20 }}>📜 Calculation History</h2>

            <div style={{ marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "white" }}>📜 Calculation History</h2>
              <button
                onClick={async () => {
                  if (window.confirm("Are you sure you want to clear all history?")) {
                    try {
                      await clearAllHistory(); // call your service function
                      setHistory([]); // clear local state immediately
                    } catch (err) {
                      console.error(err);
                      alert("Failed to clear history");
                    }
                  }
                }}
                style={{
                  padding: "6px 12px",
                  borderRadius: 8,
                  border: `2px solid ${colors.orange}`,
                  background: "transparent",
                  color: colors.orange,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Clear All
              </button>
            </div>

            <div style={{ display: "grid", gap: 8 }}>
              {history.length === 0 ? (
                <div style={{ color: colors.grayText }}>No history yet</div>
              ) : (
                history.slice(0, 6).map((item) => (
                  <div key={item.id} style={{
                    padding: "12px",
                    background: "rgba(249,115,22,0.1)",
                    borderRadius: 8,
                    border: `1px solid rgba(249,115,22,0.2)`,
                    fontSize: 12,
                    color: colors.yellow,
                    fontFamily: '"Fira Code", monospace',
                    lineHeight: 1.4,
                  }}>
                    {item.item}
                  </div>
                ))
              )}
            </div>




            {/* Info Cards */}
            <div style={{ marginTop: 24, display: "grid", gap: 12 }}>
              <div style={{ padding: 16, borderRadius: 10, background: "rgba(250,204,21,0.1)", border: `1px solid rgba(250,204,21,0.2)` }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: colors.yellow, marginBottom: 6 }}>💡 Tip</div>
                <p style={{ margin: 0, fontSize: 12, color: "#d1d5db" }}>Use keyboard numbers for faster calculation</p>
              </div>

              <div style={{ padding: 16, borderRadius: 10, background: "rgba(249,115,22,0.1)", border: `1px solid rgba(249,115,22,0.2)` }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: colors.orange, marginBottom: 6 }}>✨ Features</div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: "#d1d5db", lineHeight: 1.6 }}>
                  <li>Basic arithmetic operations</li>
                  <li>Percentage calculations</li>
                  <li>Calculation history tracking</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Calculator;
