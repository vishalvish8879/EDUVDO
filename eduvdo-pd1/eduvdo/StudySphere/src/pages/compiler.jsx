import React, { useState } from "react";
import PageLayout from "../components/PageLayout";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const Compiler = () => {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("python");
  const [langOpen, setLangOpen] = useState(false);
  const [code, setCode] = useState('print("Hello world!")');
  const [output, setOutput] = useState("(Run the program to view its output)");
  const [input, setInput] = useState("");

  const languages = [
    { name: "Python", value: "python" },
    { name: "JavaScript", value: "javascript" },
    { name: "C", value: "c" },
    { name: "C++", value: "cpp" },
    { name: "Java", value: "java" },
  ];

  const handleRun = async () => {
    setOutput("Running...");

    try {
      const res = await fetch("http://localhost:5000/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language,
          code,
          input,
        }),
      });

      const data = await res.json();
      setOutput(data.output || "(No output)");
    } catch (err) {
      setOutput("Error connecting to compiler backend");
    }
  };

  const handleSave = () => {
    if (!code.trim()) {
      alert("Nothing to save!");
      return;
    }

    let extension = "txt";
    let fileName = title || "code";

    switch (language) {
      case "python":
        extension = "py";
        break;
      case "javascript":
        extension = "js";
        break;
      case "c":
        extension = "c";
        break;
      case "cpp":
        extension = "cpp";
        break;
      case "java":
        extension = "java";
        fileName = "Main";
        break;
      default:
        extension = "txt";
    }

    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName}.${extension}`;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};


  return (
    <PageLayout>
      <div
        style={{
          background: colors.dark,
          borderRadius: 16,
          padding: 20,
          minHeight: "calc(100vh - 200px)",
        }}
      >
        {/* Title */}
        <input
          type="text"
          placeholder="Enter a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: 8,
            border: "1px solid rgba(249,115,22,0.3)",
            background: "rgba(255,255,255,0.05)",
            color: "white",
            fontSize: 14,
            marginBottom: 14,
            fontWeight: 600,
          }}
        />

        {/* Language + Buttons */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 16,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Custom Dropdown */}
          <div style={{ position: "relative", minWidth: 160 }}>
            <div
              onClick={() => setLangOpen(!langOpen)}
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                border: "1px solid rgba(249,115,22,0.5)",
                background: "linear-gradient(180deg, #0f172a, #020617)",
                color: "#fef3c7",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
              }}
            >
              {languages.find((l) => l.value === language)?.name}
              <span style={{ opacity: 0.7 }}>▾</span>
            </div>

            {langOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "110%",
                  left: 0,
                  right: 0,
                  background: "#020617",
                  borderRadius: 10,
                  border: "1px solid rgba(249,115,22,0.4)",
                  overflow: "hidden",
                  zIndex: 1000,
                  boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
                }}
              >
                {languages.map((lang) => (
                  <div
                    key={lang.value}
                    onClick={() => {
                      setLanguage(lang.value);
                      setLangOpen(false);
                    }}
                    style={{
                      padding: "10px 14px",
                      color: "#fef3c7",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      background:
                        language === lang.value
                          ? "rgba(249,115,22,0.2)"
                          : "transparent",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(249,115,22,0.35)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background =
                        language === lang.value
                          ? "rgba(249,115,22,0.2)"
                          : "transparent")
                    }
                  >
                    {lang.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleRun}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "none",
              background: colors.orange,
              color: "white",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(249,115,22,0.3)",
            }}
          >
            ▶ Run
          </button>

          <button
            onClick={handleSave}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: `1px solid ${colors.orange}`,
              background: "transparent",
              color: colors.orange,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            💾 Save
          </button>
        </div>

        {/* Editor + Output */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ color: colors.orange, fontSize: 12, fontWeight: 700 }}>
              CODE
            </label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{
                width: "100%",
                height: 350,
                padding: 12,
                borderRadius: 8,
                border: "1px solid rgba(249,115,22,0.2)",
                background: "rgba(255,255,255,0.04)",
                color: "#fef3c7",
                fontFamily: "Fira Code, monospace",
                fontSize: 13,
              }}
            />

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Input data (if needed)"
              style={{
                width: "100%",
                height: 80,
                marginTop: 8,
                padding: 10,
                borderRadius: 6,
                border: "1px solid rgba(249,115,22,0.2)",
                background: "rgba(255,255,255,0.04)",
                color: "#fef3c7",
                fontFamily: "Fira Code, monospace",
                fontSize: 12,
              }}
            />
          </div>

          <div>
            <label style={{ color: colors.orange, fontSize: 12, fontWeight: 700 }}>
              OUTPUT
            </label>
            <div
              style={{
                height: 350,
                padding: 12,
                borderRadius: 8,
                border: "1px solid rgba(249,115,22,0.2)",
                background: "rgba(255,255,255,0.02)",
                color: "#d1d5db",
                fontFamily: "Fira Code, monospace",
                whiteSpace: "pre-wrap",
                overflow: "auto",
              }}
            >
              {output}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Compiler;
