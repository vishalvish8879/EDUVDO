import React, { useState, useEffect } from "react";
import PageLayout from "../components/PageLayout";
import "../App.css";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const YOUTUBE_API_KEY = "AIzaSyCeHNfxYOrKUIAAjwDNpFQJ-SYVE3Sl2Cc";
const YOUTUBE_API_URL = "https://www.googleapis.com/youtube/v3";

// Fallback sample videos for when API fails
const fallbackVideos = [
  {
    videoId: "dQw4w9WgXcQ",
    title: "Physics - Mechanics Fundamentals",
    channel: "Physics Education",
    views: 245000,
    duration: "18:32",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    category: "Physics",
  },
  {
    videoId: "jNQXAC9IVRw",
    title: "Chemistry - Periodic Table Explained",
    channel: "Chemistry Tutorial",
    views: 189000,
    duration: "22:15",
    thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/hqdefault.jpg",
    category: "Chemistry",
  },
  {
    videoId: "9bZkp7q19f0",
    title: "Mathematics - Calculus Basics",
    channel: "Math Academy",
    views: 421000,
    duration: "25:48",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    category: "Mathematics",
  },
  {
    videoId: "tYzMGcUty6s",
    title: "Computer Science - Data Structures",
    channel: "Programming Tutorial",
    views: 356000,
    duration: "31:22",
    thumbnail: "https://img.youtube.com/vi/tYzMGcUty6s/hqdefault.jpg",
    category: "Computer Science",
  },
  {
    videoId: "r0sJvNtYNKY",
    title: "Web Development - JavaScript Basics",
    channel: "Web Dev Academy",
    views: 512000,
    duration: "28:45",
    thumbnail: "https://img.youtube.com/vi/r0sJvNtYNKY/hqdefault.jpg",
    category: "Web Development",
  },
  {
    videoId: "VscGWbze9vM",
    title: "Biology - Cell Structure Tutorial",
    channel: "Biology Channel",
    views: 156000,
    duration: "19:22",
    thumbnail: "https://img.youtube.com/vi/VscGWbze9vM/hqdefault.jpg",
    category: "Biology",
  },
  {
    videoId: "RIZkFG5K_Ac",
    title: "Python Programming - Complete Course",
    channel: "Code with Python",
    views: 678000,
    duration: "45:30",
    thumbnail: "https://img.youtube.com/vi/RIZkFG5K_Ac/hqdefault.jpg",
    category: "Programming",
  },
  {
    videoId: "RIZkFG5K",
    title: "Machine Learning Basics",
    channel: "AI Learning Hub",
    views: 287000,
    duration: "36:15",
    thumbnail: "https://img.youtube.com/vi/RIZkFG5K/hqdefault.jpg",
    category: "Data Science",
  },
];

// Educational channel IDs and keywords
const educationalKeywords = [
  "NCERT",
  "ICSE",
  "CBSE",
  "Physics class 11",
  "Chemistry class 12",
  "Mathematics class 10",
  "Biology tutorial",
  "History lesson",
  "Geography education",
  "English grammar",
  "Economics tutorial",
  "Science education",
  "Computer Science tutorial",
  "IT fundamentals",
  "Data Structures and Algorithms",
  "Web Development",
  "Java programming",
  "Python tutorial",
  "C++ programming",
  "JavaScript tutorial",
  "Database management",
  "Networking basics",
  "Operating Systems",
  "Software Engineering",
  "Cyber Security",
  "Machine Learning tutorial",
  "Artificial Intelligence",
  "Cloud Computing",
  "DevOps tutorial",
];

const categories = [
  "All",
  "Physics",
  "Chemistry",
  "Mathematics",
  "Biology",
  "History",
  "Geography",
  "English",
  "Economics",
  "Computer Science",
  "Programming",
  "Web Development",
  "Data Science",
  "IT & Networking",
  "Software Engineering",
];

// Utility function to format view counts
const formatViews = (views) => {
  if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
  if (views >= 1000) return (views / 1000).toFixed(1) + "K";
  return views;
};

// Utility function to convert ISO duration to readable format
const convertDuration = (isoDuration) => {
  const regex = /PT(\d+H)?(\d+M)?(\d+S)?/;
  const matches = isoDuration.match(regex);
  let duration = "";

  if (matches[1]) duration += matches[1];
  if (matches[2]) duration += matches[2];
  if (matches[3]) duration += matches[3];

  return duration || "0:00";
};

const VideoCard = ({ video, isMobile }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle = {
    borderRadius: 12,
    overflow: "hidden",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(249,115,22,0.2)",
    transition: "all 0.3s ease",
    transform: isHovered ? "translateY(-8px)" : "translateY(0)",
    boxShadow: isHovered
      ? "0 20px 50px rgba(249,115,22,0.3)"
      : "0 10px 25px rgba(0,0,0,0.2)",
    cursor: "pointer",
  };

  const thumbnailStyle = {
    width: "100%",
    aspectRatio: "16/9",
    background: `linear-gradient(135deg, ${colors.orange}33, ${colors.yellow}33)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    backgroundImage: `url(${video.thumbnail})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const playButtonStyle = {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: "50%",
    background: `rgba(${isHovered ? "249,115,22,0.9" : "249,115,22,0.7"})`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: 24,
    transition: "all 0.3s ease",
    opacity: isHovered ? 1 : 0,
    cursor: "pointer",
  };

  const durationStyle = {
    position: "absolute",
    bottom: 8,
    right: 8,
    background: "rgba(17,24,39,0.9)",
    color: "white",
    padding: "4px 8px",
    borderRadius: 4,
    fontSize: 11,
    fontWeight: 700,
  };

  const contentStyle = {
    padding: 12,
  };

  const titleStyle = {
    fontWeight: 700,
    fontSize: isMobile ? 13 : 14,
    color: "white",
    marginBottom: 8,
    lineHeight: 1.4,
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
  };

  const metaStyle = {
    fontSize: 12,
    color: colors.grayText,
    marginBottom: 4,
  };

  const handleVideoClick = () => {
    window.open(`https://www.youtube.com/watch?v=${video.videoId}`, "_blank");
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleVideoClick}
    >
      <div style={thumbnailStyle}>
        <div style={playButtonStyle}>▶</div>
        <div style={durationStyle}>{video.duration}</div>
      </div>
      <div style={contentStyle}>
        <div style={titleStyle}>{video.title}</div>
        <div style={metaStyle}>{video.channel}</div>
        <div style={metaStyle}>{formatViews(video.views)} views</div>
      </div>
    </div>
  );
};

const YoutubeVideos = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [allVideos, setAllVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch videos from YouTube API
  const fetchEducationalVideos = async () => {
    setLoading(true);
    setError(null);
    try {
      let allFetchedVideos = [];
      const batchSize = 5; // Fetch only first 5 keywords to avoid rate limiting

      // Fetch videos for educational keywords (in batches to avoid rate limiting)
      for (let i = 0; i < Math.min(batchSize, educationalKeywords.length); i++) {
        const keyword = educationalKeywords[i];
        
        try {
          const searchUrl = `${YOUTUBE_API_URL}/search?part=snippet&q=${encodeURIComponent(keyword + " tutorial")}&maxResults=8&type=video&order=relevance&key=${YOUTUBE_API_KEY}&safeSearch=strict`;

          const response = await fetch(searchUrl);
          if (!response.ok) {
            console.error(`Failed to fetch for keyword: ${keyword}`);
            continue; // Skip this keyword and continue with next
          }

          const data = await response.json();

          if (data.items && data.items.length > 0) {
            const videoIds = data.items
              .filter((item) => item.id.videoId)
              .map((item) => item.id.videoId)
              .join(",");

            if (videoIds) {
              // Get video details (duration, view count)
              const detailsUrl = `${YOUTUBE_API_URL}/videos?part=statistics,contentDetails,snippet&id=${videoIds}&key=${YOUTUBE_API_KEY}`;
              const detailsResponse = await fetch(detailsUrl);
              const detailsData = await detailsResponse.json();

              if (detailsData.items) {
                const processedVideos = detailsData.items.map((video) => ({
                  videoId: video.id,
                  title: video.snippet.title,
                  channel: video.snippet.channelTitle,
                  views: parseInt(video.statistics.viewCount) || 0,
                  duration: convertDuration(video.contentDetails.duration),
                  thumbnail: video.snippet.thumbnails?.high?.url || video.snippet.thumbnails?.medium?.url || "",
                  category: categorizeVideo(video.snippet.title),
                }));

                allFetchedVideos = [
                  ...allFetchedVideos,
                  ...processedVideos.filter(
                    (v) =>
                      !allFetchedVideos.find((existing) => existing.videoId === v.videoId)
                  ),
                ];
              }
            }
          }

          // Add small delay between requests to avoid rate limiting
          await new Promise((resolve) => setTimeout(resolve, 300));
        } catch (err) {
          console.error(`Error fetching for keyword ${keyword}:`, err);
          // Continue with next keyword even if this one fails
          continue;
        }
      }

      // If no videos fetched from API, use fallback data
      if (allFetchedVideos.length === 0) {
        console.warn("Using fallback video data");
        allFetchedVideos = [...fallbackVideos];
      }

      setAllVideos(allFetchedVideos);
      setFilteredVideos(allFetchedVideos);
    } catch (err) {
      console.error("Error fetching videos:", err);
      // Use fallback data on error
      setAllVideos(fallbackVideos);
      setFilteredVideos(fallbackVideos);
    } finally {
      setLoading(false);
    }
  };

  // Categorize videos based on title
  const categorizeVideo = (title) => {
    const titleLower = title.toLowerCase();
    
    // Computer Science & IT
    if (
      titleLower.includes("computer science") ||
      titleLower.includes("data structures") ||
      titleLower.includes("algorithms") ||
      titleLower.includes("dsa")
    )
      return "Computer Science";

    // Programming Languages
    if (
      titleLower.includes("python") ||
      titleLower.includes("java") ||
      titleLower.includes("c++") ||
      titleLower.includes("javascript") ||
      titleLower.includes("typescript") ||
      titleLower.includes("c programming") ||
      titleLower.includes("golang") ||
      titleLower.includes("rust")
    )
      return "Programming";

    // Web Development
    if (
      titleLower.includes("web development") ||
      titleLower.includes("html") ||
      titleLower.includes("css") ||
      titleLower.includes("react") ||
      titleLower.includes("vue") ||
      titleLower.includes("angular") ||
      titleLower.includes("node.js") ||
      titleLower.includes("express")
    )
      return "Web Development";

    // Data Science & AI
    if (
      titleLower.includes("machine learning") ||
      titleLower.includes("artificial intelligence") ||
      titleLower.includes("deep learning") ||
      titleLower.includes("data science") ||
      titleLower.includes("tensorflow") ||
      titleLower.includes("pytorch")
    )
      return "Data Science";

    // IT & Networking
    if (
      titleLower.includes("networking") ||
      titleLower.includes("database") ||
      titleLower.includes("sql") ||
      titleLower.includes("operating system") ||
      titleLower.includes("os") ||
      titleLower.includes("linux") ||
      titleLower.includes("cybersecurity") ||
      titleLower.includes("network")
    )
      return "IT & Networking";

    // Software Engineering
    if (
      titleLower.includes("software engineering") ||
      titleLower.includes("system design") ||
      titleLower.includes("devops") ||
      titleLower.includes("docker") ||
      titleLower.includes("kubernetes") ||
      titleLower.includes("git") ||
      titleLower.includes("agile")
    )
      return "Software Engineering";

    // Traditional Subjects
    if (titleLower.includes("physics")) return "Physics";
    if (titleLower.includes("chemistry")) return "Chemistry";
    if (titleLower.includes("math") || titleLower.includes("calculus"))
      return "Mathematics";
    if (titleLower.includes("biology")) return "Biology";
    if (titleLower.includes("history")) return "History";
    if (titleLower.includes("geography")) return "Geography";
    if (titleLower.includes("english") || titleLower.includes("literature"))
      return "English";
    if (titleLower.includes("economics")) return "Economics";
    
    return "All";
  };

  // Fetch videos on component mount
  useEffect(() => {
    fetchEducationalVideos();
  }, []);

  // Filter videos based on search and category
  useEffect(() => {
    let filtered = allVideos;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((v) => v.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (v) =>
          v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.channel.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredVideos(filtered);
  }, [searchQuery, selectedCategory, allVideos]);

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;

  const pageStyle = {
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    background: `radial-gradient(circle at 0% 0%, #fef3c7 0, #fde68a 35%, #f97316 80%, #f97316 100%)`,
    minHeight: "100vh",
    margin: 0,
    padding: 0,
    width: "100%",
  };

  const containerStyle = {
    maxWidth: 1180,
    margin: "0 auto",
    padding: isMobile ? "20px 12px" : "28px 24px",
    boxSizing: "border-box",
  };

  const sectionStyle = {
    background: colors.dark,
    borderRadius: 16,
    padding: isMobile ? 16 : 24,
    marginBottom: 24,
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
  };

  const searchContainerStyle = {
    display: "flex",
    gap: 12,
    marginBottom: 20,
    flexWrap: "wrap",
  };

  const searchInputStyle = {
    flex: 1,
    minWidth: "200px",
    padding: "12px 16px",
    borderRadius: 999,
    border: `1px solid ${colors.orange}40`,
    background: "rgba(255,255,255,0.08)",
    color: "white",
    fontSize: 14,
    boxSizing: "border-box",
    transition: "all 0.3s ease",
  };

  const videoGridStyle = {
    display: "grid",
    gridTemplateColumns: isMobile
      ? "1fr"
      : isTablet
        ? "repeat(2, minmax(0, 1fr))"
        : "repeat(4, minmax(0, 1fr))",
    gap: 16,
  };

  const categoryScrollStyle = {
    display: "flex",
    gap: 10,
    overflowX: "auto",
    paddingBottom: 12,
    marginBottom: 20,
    scrollBehavior: "smooth",
  };

  const categoryButtonStyle = (isActive) => ({
    padding: "8px 16px",
    borderRadius: 999,
    border: `2px solid ${isActive ? colors.orange : "rgba(249,115,22,0.3)"}`,
    background: isActive
      ? `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`
      : "rgba(255,255,255,0.05)",
    color: isActive ? colors.dark : "white",
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.3s ease",
    boxShadow: isActive ? `0 8px 20px rgba(249,115,22,0.4)` : "none",
  });

  const emptyStateStyle = {
    textAlign: "center",
    padding: "40px 20px",
    color: colors.grayText,
  };

  const titleStyle = {
    fontSize: isMobile ? 20 : 28,
    fontWeight: 800,
    color: "white",
    marginBottom: 8,
    background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  };

  const subtitleStyle = {
    fontSize: 13,
    color: colors.grayText,
    marginBottom: 20,
  };

  return (
    <PageLayout>
      <div style={pageStyle}>
        <div style={containerStyle}>
          {/* Header Section */}
          <div style={sectionStyle}>
            <div style={titleStyle}>📺 Educational Video Library</div>
            <div style={subtitleStyle}>
              Curated educational videos from YouTube - NCERT, CBSE, ICSE aligned content
            </div>

            {/* Search Bar */}
            <div style={searchContainerStyle}>
              <input
                type="text"
                placeholder="Search videos, topics, or channels..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  ...searchInputStyle,
                  onFocus: {
                    borderColor: colors.orange,
                    background: "rgba(255,255,255,0.12)",
                  },
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.orange;
                  e.target.style.background = "rgba(255,255,255,0.12)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = `${colors.orange}40`;
                  e.target.style.background = "rgba(255,255,255,0.08)";
                }}
              />
              <button
                style={{
                  padding: "10px 20px",
                  borderRadius: 999,
                  border: "none",
                  background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                  color: colors.dark,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  boxShadow: `0 8px 20px rgba(249,115,22,0.3)`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = `0 12px 30px rgba(249,115,22,0.4)`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = `0 8px 20px rgba(249,115,22,0.3)`;
                }}
              >
                🔍 Search
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div style={sectionStyle}>
            <div style={{ fontSize: 13, color: colors.grayText, marginBottom: 12 }}>
              Filter by Category
            </div>
            <div style={categoryScrollStyle}>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={categoryButtonStyle(selectedCategory === category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div style={sectionStyle}>
              <div style={emptyStateStyle}>
                <div style={{ fontSize: 40, marginBottom: 12, animation: "spin 1s linear infinite" }}>
                  ⚙️
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "white", marginBottom: 8 }}>
                  Loading Educational Videos
                </div>
                <div style={{ fontSize: 13 }}>
                  Fetching curated content from YouTube...
                </div>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div style={sectionStyle}>
              <div style={emptyStateStyle}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "white", marginBottom: 8 }}>
                  {error}
                </div>
                <button
                  onClick={() => fetchEducationalVideos()}
                  style={{
                    marginTop: 12,
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "none",
                    background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                    color: colors.dark,
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Videos Grid */}
          {!loading && !error && (
            <div style={sectionStyle}>
              {filteredVideos.length > 0 ? (
                <>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: 20,
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        color: colors.orange,
                      }}
                    >
                      ▶
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      {filteredVideos.length} Video{filteredVideos.length !== 1 ? "s" : ""}{" "}
                      Found
                    </div>
                  </div>
                  <div style={videoGridStyle}>
                    {filteredVideos.map((video) => (
                      <VideoCard key={video.videoId} video={video} isMobile={isMobile} />
                    ))}
                  </div>
                </>
              ) : (
                <div style={emptyStateStyle}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: "white", marginBottom: 8 }}>
                    No Videos Found
                  </div>
                  <div style={{ fontSize: 13 }}>
                    Try searching with different keywords or select another category
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Statistics Section */}
          {!loading && !error && allVideos.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : isTablet
                    ? "repeat(2, minmax(0, 1fr))"
                    : "repeat(3, minmax(0, 1fr))",
                gap: 16,
                marginBottom: 24,
              }}
            >
              {[
                { icon: "🎥", label: "Total Videos Loaded", value: allVideos.length },
                {
                  icon: "👁️",
                  label: "Total Views",
                  value: formatViews(allVideos.reduce((sum, v) => sum + v.views, 0)),
                },
                { icon: "✨", label: "Educational Content", value: "100% Curated" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  style={{
                    ...sectionStyle,
                    textAlign: "center",
                    padding: isMobile ? 20 : 24,
                  }}
                >
                  <div style={{ fontSize: 32, marginBottom: 10 }}>{stat.icon}</div>
                  <div style={{ fontSize: 12, color: colors.grayText, marginBottom: 6 }}>
                    {stat.label}
                  </div>
                  <div
                    style={{
                      fontSize: isMobile ? 22 : 28,
                      fontWeight: 800,
                      background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </PageLayout>
  );
};

export default YoutubeVideos;
