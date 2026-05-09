import React, { useState, useRef, useEffect } from "react";
import PageLayout from "../components/PageLayout";
import { saveNote, updateNote, deleteNote } from "../services/notes";
import { collection, query, orderBy, onSnapshot, where } from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { useNavigate } from "react-router-dom";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const Notepad = () => {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState({ id: null, content: "" });
  const [showFindReplace, setShowFindReplace] = useState(false);
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const textAreaRef = useRef(null);
  const navigate = useNavigate();

  // Track Firebase Auth state
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) setUser(currentUser);
      else navigate("/login");
    });
    return () => unsubscribe();
  }, [navigate]);

  // Load notes from Firebase
useEffect(() => {
  if (!user) return;

  const q = query(
    collection(db, "notes"),
    where("userId", "==", user.uid)
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const notesData = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => {
        // fallback if createdAt is null
        const aTime = a.createdAt?.seconds || 0;
        const bTime = b.createdAt?.seconds || 0;
        return bTime - aTime;
      });
    setNotes(notesData);
  });

  return () => unsubscribe();
}, [user]);



  const applyFormatting = (command, value = null) => {
    document.execCommand(command, false, value);
    textAreaRef.current?.focus();
  };

  const handleFindReplace = async () => {
    if (findText && currentNote.content) {
      const newContent = currentNote.content.replaceAll(findText, replaceText);
      setCurrentNote({ ...currentNote, content: newContent });

      if (currentNote.id) await updateNote(currentNote.id, newContent);

      setFindText("");
      setReplaceText("");
    }
  };

const handleSaveNote = async () => {
  if (!currentNote.content.trim()) return;

  if (!user) {
    alert("Please login to save your notes");
    navigate("/login");
    return;
  }

  try {
    if (currentNote.id) {
      await updateNote(currentNote.id, currentNote.content);
      alert("Note updated!");
    } else {
      const docRef = await saveNote(currentNote.content);
      setCurrentNote((prev) => ({ ...prev, id: docRef.id }));
      setNotes((prevNotes) => [
        { id: docRef.id, content: currentNote.content, createdAt: new Date() },
        ...prevNotes,
      ]); // Add the new note immediately to sidebar
      alert("Note saved!");
    }
  } catch (err) {
    console.error("Save failed:", err);
    alert("Failed to save note. Check console.");
  }
};


  const handleDeleteNote = async (id) => {
    if (!id) return;
    const ok = window.confirm("Are you sure you want to delete this note?");
    if (!ok) return;

    try {
      await deleteNote(id);
      if (currentNote.id === id) setCurrentNote({ id: null, content: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const toolbarButton = (icon, label, onClick, isActive = false) => (
    <button
      title={label}
      onClick={onClick}
      style={{
        padding: "6px 8px",
        border: "none",
        background: isActive ? colors.orange : "rgba(255,255,255,0.05)",
        color: isActive ? colors.dark : "#9ca3af",
        borderRadius: 4,
        cursor: "pointer",
        fontSize: 13,
        fontWeight: 600,
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        if (!isActive) e.target.style.background = "rgba(249,115,22,0.15)";
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.target.style.background = "rgba(255,255,255,0.05)";
      }}
    >
      {icon}
    </button>
  );

  return (
    <PageLayout>
      <div
        style={{
          background: colors.dark,
          borderRadius: 16,
          padding: 0,
          overflow: "hidden",
          minHeight: "calc(100vh - 200px)",
          display: "flex",
        }}
      >
        {/* Sidebar with notes list */}
        <div
          style={{
            width: 250,
            background: "#1f2937",
            borderRight: `1px solid rgba(249,115,22,0.2)`,
            padding: 10,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            overflowY: "auto",
          }}
        >
          <button
            onClick={() => setCurrentNote({ id: null, content: "" })}
            style={{
              padding: "8px",
              background: colors.orange,
              color: colors.dark,
              borderRadius: 4,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            + New Note
          </button>

          {notes.length === 0 && (
            <div style={{ color: "#9ca3af", marginTop: 10 }}>
              No notes found.
            </div>
          )}

          {notes.map((note) => (
            <div
              key={note.id}
              onClick={() =>
                setCurrentNote({ id: note.id, content: note.content })
              }
              style={{
                padding: 8,
                borderRadius: 4,
                cursor: "pointer",
                background:
                  currentNote.id === note.id ? colors.orange : "transparent",
                color: currentNote.id === note.id ? colors.dark : "#e5e7eb",
                wordBreak: "break-word",
              }}
            >
              {note.content.substring(0, 30) || "Empty Note..."}
            </div>
          ))}
        </div>

        {/* Main editor */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* Toolbar */}
          <div
            style={{
              background: "#111827",
              padding: "10px 16px",
              display: "flex",
              gap: 8,
              alignItems: "center",
              borderBottom: `1px solid rgba(249,115,22,0.15)`,
              flexWrap: "wrap",
            }}
          >
            {toolbarButton("💾", "Save", handleSaveNote)}
            {toolbarButton("🗑️", "Delete", () =>
              handleDeleteNote(currentNote.id)
            )}
            {toolbarButton("↶", "Undo", () => document.execCommand("undo"))}
            {toolbarButton("↷", "Redo", () => document.execCommand("redo"))}
            {toolbarButton("B", "Bold", () => applyFormatting("bold"))}
            {toolbarButton("I", "Italic", () => applyFormatting("italic"))}
            {toolbarButton("U", "Underline", () =>
              applyFormatting("underline")
            )}
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              {toolbarButton("🔍", "Find/Replace", () =>
                setShowFindReplace(!showFindReplace)
              )}
            </div>
          </div>

          {/* Find/Replace */}
          {showFindReplace && (
            <div
              style={{
                background: "#1f2937",
                padding: "12px 16px",
                borderBottom: `1px solid rgba(249,115,22,0.15)`,
                display: "flex",
                gap: 8,
                alignItems: "center",
              }}
            >
              <input
                placeholder="Find..."
                value={findText}
                onChange={(e) => setFindText(e.target.value)}
                style={{
                  padding: "6px 10px",
                  borderRadius: 4,
                  border: `1px solid rgba(249,115,22,0.2)`,
                  background: "rgba(255,255,255,0.05)",
                  color: "#fef3c7",
                  fontSize: 12,
                }}
              />
              <input
                placeholder="Replace with..."
                value={replaceText}
                onChange={(e) => setReplaceText(e.target.value)}
                style={{
                  padding: "6px 10px",
                  borderRadius: 4,
                  border: `1px solid rgba(249,115,22,0.2)`,
                  background: "rgba(255,255,255,0.05)",
                  color: "#fef3c7",
                  fontSize: 12,
                }}
              />
              <button
                onClick={handleFindReplace}
                style={{
                  padding: "6px 12px",
                  borderRadius: 4,
                  border: "none",
                  background: colors.orange,
                  color: colors.dark,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Replace All
              </button>
            </div>
          )}

          {/* Text Editor */}
          <textarea
            ref={textAreaRef}
            value={currentNote.content}
            onChange={(e) =>
              setCurrentNote({ ...currentNote, content: e.target.value })
            }
            placeholder="Start typing your notes here..."
            style={{
              flex: 1,
              padding: 16,
              border: "none",
              background: "rgba(255,255,255,0.02)",
              color: "#fef3c7",
              fontSize: 14,
              fontFamily: '"Fira Code", monospace',
              resize: "none",
              outline: "none",
            }}
          />
        </div>
      </div>
    </PageLayout>
  );
};

export default Notepad;
