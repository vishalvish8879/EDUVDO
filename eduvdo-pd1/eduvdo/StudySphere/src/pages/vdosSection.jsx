import React, { useState, useRef } from "react";
import PageLayout from "../components/PageLayout";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const Videos = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [videoTitle, setVideoTitle] = useState("");
  const [videoDescription, setVideoDescription] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [isPublic, setIsPublic] = useState(true);
  const [allowComments, setAllowComments] = useState(true);
  const [allowDuet, setAllowDuet] = useState(true);
  const [allowStitch, setAllowStitch] = useState(true);
  const [copyrightCheck, setCopyrightCheck] = useState(false);
  const fileInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const dragOverRef = useRef(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    dragOverRef.current = true;
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    dragOverRef.current = false;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setUploadedFile(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files.length > 0) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleCoverSelect = (e) => {
    if (e.target.files.length > 0) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCoverImage(event.target.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (uploadedFile && videoTitle) {
      alert(`Uploaded: ${videoTitle}\nFile: ${uploadedFile.name}`);
      setUploadedFile(null);
      setVideoTitle("");
      setVideoDescription("");
      setCoverImage(null);
    } else {
      alert("Please select a file and enter a title");
    }
  };

  return (
    <PageLayout>
      <div style={{ background: colors.dark, borderRadius: 16, padding: 24, minHeight: "calc(100vh - 200px)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "white" }}>Upload Videos</h2>
          <button
            onClick={handleUpload}
            style={{
              padding: "10px 20px",
              borderRadius: 8,
              border: "none",
              background: colors.orange,
              color: colors.dark,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: `0 4px 12px rgba(249,115,22,0.3)`,
            }}
          >
            + Upload
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Left: Upload Section */}
          <div>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              style={{
                border: `2px dashed ${dragOverRef.current ? colors.orange : "rgba(249,115,22,0.3)"}`,
                borderRadius: 12,
                padding: 32,
                textAlign: "center",
                background: dragOverRef.current ? "rgba(249,115,22,0.1)" : "rgba(255,255,255,0.02)",
                transition: "all 0.3s",
              }}
            >
              {uploadedFile ? (
                <div>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>✅</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: colors.orange, marginBottom: 4 }}>
                    {uploadedFile.name}
                  </div>
                  <div style={{ fontSize: 12, color: colors.grayText }}>
                    {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      marginTop: 12,
                      padding: "8px 16px",
                      borderRadius: 6,
                      border: `1px solid ${colors.orange}`,
                      background: "transparent",
                      color: colors.orange,
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Change file
                  </button>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>📹</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#e5e7eb", marginBottom: 8 }}>
                    Select video to upload
                  </div>
                  <div style={{ fontSize: 12, color: colors.grayText, marginBottom: 16 }}>Or drag and drop a file</div>
                  
                  <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: 12, marginBottom: 16, textAlign: "left", fontSize: 11, color: colors.grayText, lineHeight: 1.6 }}>
                    <div>📋 <strong>MP4 or WebM</strong></div>
                    <div>📐 <strong>720x280 resolution</strong> or higher</div>
                    <div>⏱️ <strong>Up to 10 minutes</strong></div>
                    <div>💾 <strong>Less than 2 GB</strong></div>
                  </div>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      padding: "10px 24px",
                      borderRadius: 8,
                      border: "none",
                      background: colors.orange,
                      color: colors.dark,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.transform = "translateY(-2px)")}
                    onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
                  >
                    Select file
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/webm"
                    onChange={handleFileSelect}
                    style={{ display: "none" }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right: Video Details */}
          <div>
            {/* Video Title */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: colors.orange, marginBottom: 6, textTransform: "uppercase" }}>
                Video Title
              </label>
              <input
                type="text"
                placeholder="Enter video title..."
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: `1px solid rgba(249,115,22,0.2)`,
                  background: "rgba(255,255,255,0.05)",
                  color: "#fef3c7",
                  fontSize: 13,
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Cover Image */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: colors.orange, marginBottom: 6, textTransform: "uppercase" }}>
                Cover Image
              </label>
              <div
                onClick={() => coverInputRef.current?.click()}
                style={{
                  width: "100%",
                  height: 120,
                  borderRadius: 8,
                  border: `1px solid rgba(249,115,22,0.2)`,
                  background: coverImage ? `url(${coverImage}) center/cover` : "rgba(255,255,255,0.05)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = colors.orange)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(249,115,22,0.2)")}
              >
                {!coverImage && (
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>🖼️</div>
                    <div style={{ fontSize: 11, color: colors.grayText }}>Click to upload cover</div>
                  </div>
                )}
              </div>
              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverSelect}
                style={{ display: "none" }}
              />
            </div>

            {/* Video Description */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: colors.orange, marginBottom: 6, textTransform: "uppercase" }}>
                Description
              </label>
              <textarea
                placeholder="Add a description..."
                value={videoDescription}
                onChange={(e) => setVideoDescription(e.target.value)}
                style={{
                  width: "100%",
                  height: 80,
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: `1px solid rgba(249,115,22,0.2)`,
                  background: "rgba(255,255,255,0.05)",
                  color: "#fef3c7",
                  fontSize: 13,
                  boxSizing: "border-box",
                  resize: "vertical",
                }}
              />
            </div>

            {/* Visibility Settings */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: colors.orange, marginBottom: 6, textTransform: "uppercase" }}>
                Who can view this video
              </label>
              <select
                value={isPublic ? "public" : "private"}
                onChange={(e) => setIsPublic(e.target.value === "public")}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: `1px solid rgba(249,115,22,0.2)`,
                  background: "rgba(255,255,255,0.05)",
                  color: "#fef3c7",
                  fontSize: 13,
                }}
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="unlisted">Unlisted</option>
              </select>
            </div>

            {/* Permissions */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: colors.orange, marginBottom: 10, textTransform: "uppercase" }}>
                Allow users to:
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { label: "Comment", state: allowComments, setState: setAllowComments },
                  { label: "Duet", state: allowDuet, setState: setAllowDuet },
                  { label: "Stitch", state: allowStitch, setState: setAllowStitch },
                ].map((item) => (
                  <label key={item.label} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={item.state}
                      onChange={(e) => item.setState(e.target.checked)}
                      style={{
                        width: 18,
                        height: 18,
                        cursor: "pointer",
                        accentColor: colors.orange,
                      }}
                    />
                    <span style={{ fontSize: 13, color: "#e5e7eb" }}>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Copyright Check */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#e5e7eb" }}>Run a copyright check</label>
              <input
                type="checkbox"
                checked={copyrightCheck}
                onChange={(e) => setCopyrightCheck(e.target.checked)}
                style={{
                  width: 20,
                  height: 20,
                  cursor: "pointer",
                  accentColor: colors.orange,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Videos;
