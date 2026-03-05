import { useState, useRef, useEffect, useCallback } from "react";

const COVER_IMAGE = "https://covers.openlibrary.org/b/id/"; // Book covers API

const BOOKS = [
    { id: "8225261", title: "1984", year: 1949, rating: 9.0, genres: ["Dystopian", "Sci-Fi", "Political"], cover: "8225261-L.jpg", overview: "Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real." },
    { id: "10521270", title: "The Great Gatsby", year: 1925, rating: 8.5, genres: ["Classic", "Fiction", "Romance"], cover: "10521270-L.jpg", overview: "A novel of the Jazz Age on Long Island, The Great Gatsby depicts narrator Nick Carraway's interactions with mysterious millionaire Jay Gatsby." },
    { id: "8259431", title: "To Kill a Mockingbird", year: 1960, rating: 9.2, genres: ["Classic", "Historical", "Drama"], cover: "8259431-L.jpg", overview: "The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it." },
    { id: "10582496", title: "Harry Potter and the Sorcerer's Stone", year: 1997, rating: 8.8, genres: ["Fantasy", "Young Adult", "Adventure"], cover: "10582496-L.jpg", overview: "Harry Potter's life is miserable. His parents are dead and he's stuck with his heartless relatives. But then he gets a letter from Hogwarts." },
    { id: "8091016", title: "The Lord of the Rings", year: 1954, rating: 9.5, genres: ["Fantasy", "Adventure", "Classic"], cover: "8091016-L.jpg", overview: "One Ring to rule them all, One Ring to find them, One Ring to bring them all and in the darkness bind them." },
    { id: "8231990", title: "Pride and Prejudice", year: 1813, rating: 8.7, genres: ["Classic", "Romance", "Fiction"], cover: "8231990-L.jpg", overview: "Since its immediate success in 1813, Pride and Prejudice has remained one of the most popular novels in the English language." },
    { id: "8226154", title: "The Catcher in the Rye", year: 1951, rating: 8.0, genres: ["Classic", "Fiction", "Young Adult"], cover: "8226154-L.jpg", overview: "The hero-narrator of The Catcher in the Rye is an ancient child of sixteen, a native New Yorker named Holden Caulfield." },
    { id: "8406786", title: "The Hobbit", year: 1937, rating: 8.9, genres: ["Fantasy", "Adventure", "Classic"], cover: "8406786-L.jpg", overview: "A great modern classic and the prelude to The Lord of the Rings. Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life." },
    { id: "8228301", title: "Fahrenheit 451", year: 1953, rating: 8.6, genres: ["Dystopian", "Sci-Fi", "Fiction"], cover: "8228301-L.jpg", overview: "Guy Montag is a fireman. His job is to destroy the most illegal of commodities, the printed book, along with the houses in which they are hidden." },
    { id: "8101412", title: "Jane Eyre", year: 1847, rating: 8.5, genres: ["Classic", "Romance", "Fiction"], cover: "8101412-L.jpg", overview: "Orphaned as a child, Jane has felt an outcast her whole young life. Her courage is tested once again when she arrives at Thornfield Hall." },
    { id: "8286968", title: "The Alchemist", year: 1988, rating: 8.2, genres: ["Fiction", "Philosophy", "Fantasy"], cover: "8286968-L.jpg", overview: "Paulo Coelho's enchanting novel has inspired a devoted following around the world. This story, dazzling in its powerful simplicity and inspiring wisdom, is about an Andalusian shepherd boy." },
    { id: "10555627", title: "Dune", year: 1965, rating: 9.1, genres: ["Sci-Fi", "Adventure", "Fantasy"], cover: "10555627-L.jpg", overview: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world." },
    { id: "8227656", title: "Brave New World", year: 1932, rating: 8.8, genres: ["Dystopian", "Sci-Fi", "Classic"], cover: "8227656-L.jpg", overview: "Aldous Huxley's profoundly important classic of world literature, Brave New World is a searching vision of an unequal, technologically-advanced future." },
    { id: "8234676", title: "The Picture of Dorian Gray", year: 1890, rating: 8.3, genres: ["Classic", "Fiction", "Horror"], cover: "8234676-L.jpg", overview: "Oscar Wilde's story of a fashionable young man who sells his soul for eternal youth and beauty." },
    { id: "8086054", title: "The Chronicles of Narnia", year: 1950, rating: 8.7, genres: ["Fantasy", "Children", "Adventure"], cover: "8086054-L.jpg", overview: "Journeys to the end of the world, fantastic creatures, and epic battles between good and evil." },
    { id: "8259489", title: "Animal Farm", year: 1945, rating: 8.9, genres: ["Classic", "Political", "Fiction"], cover: "8259489-L.jpg", overview: "A farm is taken over by its overworked, mistreated animals. With flaming idealism and stirring slogans, they set out to create a paradise of progress, justice, and equality." },
    { id: "8225251", title: "Frankenstein", year: 1818, rating: 8.4, genres: ["Horror", "Sci-Fi", "Classic"], cover: "8225251-L.jpg", overview: "Mary Shelley's tale of a man who creates a monster, a story that has thrilled and terrified readers since its first publication." },
    { id: "8225258", title: "Dracula", year: 1897, rating: 8.3, genres: ["Horror", "Classic", "Fiction"], cover: "8225258-L.jpg", overview: "A rich selection of background and source materials is provided in three areas: Contexts includes probable inspirations for Dracula." },
    { id: "8225254", title: "The Brothers Karamazov", year: 1880, rating: 9.3, genres: ["Classic", "Philosophy", "Fiction"], cover: "8225254-L.jpg", overview: "The Brothers Karamazov is a passionate philosophical novel set in 19th-century Russia, that enters deeply into the ethical debates of God, free will, and morality." },
    { id: "8225252", title: "Crime and Punishment", year: 1866, rating: 9.1, genres: ["Classic", "Psychological", "Fiction"], cover: "8225252-L.jpg", overview: "Raskolnikov, a destitute and desperate former student, wanders through the slums of St Petersburg and commits a random murder." },
];

const MOODS = [
    { emoji: "🧝", label: "Epic Fantasy", query: "fantasy magical adventure epic" },
    { emoji: "🚀", label: "Sci-Fi Worlds", query: "sci-fi futuristic space dystopian" },
    { emoji: "💖", label: "Heartwarming", query: "romance love emotional touching" },
    { emoji: "🕵️", label: "Thrilling Mystery", query: "mystery detective suspense thriller" },
    { emoji: "🧠", label: "Deep Thoughts", query: "philosophy classic profound intellectual" },
    { emoji: "👻", label: "Spooky", query: "horror scary creepy gothic" },
    { emoji: "🌍", label: "History & Bio", query: "history biography real facts historical" },
    { emoji: "🎭", label: "Timeless Classics", query: "classic literature masterpiece historical" },
];

export default function BookRecommender() {
    const [view, setView] = useState("home"); // home | browse | detail | recommend
    const [selectedBook, setSelectedBook] = useState(null);
    const [recommendations, setRecommendations] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterGenre, setFilterGenre] = useState("All");
    const [readingList, setReadingList] = useState([]);
    const [aiPrompt, setAiPrompt] = useState("");
    const [aiRecs, setAiRecs] = useState(null);
    const [activeMood, setActiveMood] = useState(null);
    const [imgErrors, setImgErrors] = useState({});

    const allGenres = ["All", ...Array.from(new Set(BOOKS.flatMap(b => b.genres))).sort()];

    const filteredBooks = BOOKS.filter(b => {
        const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchGenre = filterGenre === "All" || b.genres.includes(filterGenre);
        return matchSearch && matchGenre;
    });

    const toggleReadingList = (id) => {
        setReadingList(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const getRecommendations = async (book) => {
        setIsLoading(true);
        setRecommendations([]);
        try {
            const response = await fetch("https://api.anthropic.com/v1/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                // Mock API call to display simulated recommendations since we don't have API keys on client side
                body: JSON.stringify({
                    model: "claude-sonnet-4-20250514",
                    max_tokens: 1000,
                    messages: [{
                        role: "user",
                        content: `Given a book database, recommend 4 similar books for someone who liked "${book.title}" (${book.year}), genres: ${book.genres.join(", ")}.
Book database: ${JSON.stringify(BOOKS.map(b => ({ id: b.id, title: b.title, year: b.year, genres: b.genres, rating: b.rating })))}
Exclude "${book.title}" itself. Return ONLY a JSON array of 4 book IDs from the database that best match. Example: ["872585", "346698", "792307", "1214314"]
Return only the JSON array, no other text.`
                    }]
                })
            });
            const data = await response.json();
            const text = data.content?.[0]?.text || "[]";
            const ids = JSON.parse(text.replace(/```json|```/g, "").trim());
            const recs = ids.map(id => BOOKS.find(b => b.id === id)).filter(Boolean);
            setRecommendations(recs);
        } catch (e) {
            const fallback = BOOKS.filter(b => b.id !== book.id && b.genres.some(g => book.genres.includes(g))).slice(0, 4);
            setRecommendations(fallback);
        }
        setIsLoading(false);
    };

    const getAiRecommendations = async (prompt) => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setAiRecs(null);
        setView("recommend");
        try {
            const response = await fetch("https://api.anthropic.com/v1/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    model: "claude-sonnet-4-20250514",
                    max_tokens: 1200,
                    messages: [{
                        role: "user",
                        content: `You are a literature expert and recommendation engine. A user says: "${prompt}"
Book database: ${JSON.stringify(BOOKS.map(b => ({ id: b.id, title: b.title, year: b.year, genres: b.genres, rating: b.rating, overview: b.overview })))}
Based on the user's request, select 6 books from the database that best match. Return ONLY a JSON object with this structure:
{
  "summary": "A one-sentence description of why these books match",
  "ids": [id1, id2, id3, id4, id5, id6]
}
Return only the JSON, no other text.`
                    }]
                })
            });
            const data = await response.json();
            const text = data.content?.[0]?.text || "{}";
            const result = JSON.parse(text.replace(/```json|```/g, "").trim());
            const books = (result.ids || []).map(id => BOOKS.find(b => b.id === id)).filter(Boolean);
            setAiRecs({ summary: result.summary, books });
        } catch (e) {
            // Graceful fallback
            const fallbackMatches = BOOKS.filter(b => b.overview.toLowerCase().includes(prompt.toLowerCase()) || b.genres.some(g => prompt.toLowerCase().includes(g.toLowerCase()))).slice(0, 6);
            const docs = fallbackMatches.length > 0 ? fallbackMatches : BOOKS.slice(0, 6);
            setAiRecs({ summary: "Here are some great reading picks from our library:", books: docs });
        }
        setIsLoading(false);
    };

    const handleMoodSelect = (mood) => {
        setActiveMood(mood.label);
        setAiPrompt(`I'm in the mood for ${mood.label.toLowerCase()} books - something ${mood.query}`);
        getAiRecommendations(`I'm in the mood for ${mood.label.toLowerCase()} books - something ${mood.query}`);
    };

    const handleImgError = (id) => setImgErrors(prev => ({ ...prev, [id]: true }));

    const coverUrl = (book) => imgErrors[book.id]
        ? `https://placehold.co/500x750/1c1917/d6d3d1?text=${encodeURIComponent(book.title)}`
        : `${COVER_IMAGE}${book.cover}`;

    const StarRating = ({ rating }) => {
        const stars = Math.round(rating / 2);
        return (
            <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
                {[1, 2, 3, 4, 5].map(i => (
                    <span key={i} style={{ color: i <= stars ? "#fbbf24" : "#444", fontSize: 12 }}>★</span>
                ))}
                <span style={{ color: "#aaa", fontSize: 11, marginLeft: 4 }}>{rating.toFixed(1)}</span>
            </div>
        );
    };

    const BookCard = ({ book, size = "normal" }) => {
        const inReadingList = readingList.includes(book.id);
        const small = size === "small";
        return (
            <div
                onClick={() => { setSelectedBook(book); setView("detail"); getRecommendations(book); }}
                style={{
                    background: "linear-gradient(145deg, #292524, #1c1917)",
                    borderRadius: 12,
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    border: "1px solid #44403c",
                    position: "relative",
                    width: small ? 130 : "100%",
                    flexShrink: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 30px rgba(217, 119, 6, 0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
                <div style={{ position: "relative" }}>
                    <img
                        src={coverUrl(book)}
                        alt={book.title}
                        onError={() => handleImgError(book.id)}
                        style={{ width: "100%", height: small ? 190 : 280, objectFit: "cover", display: "block" }}
                    />
                    <button
                        onClick={e => { e.stopPropagation(); toggleReadingList(book.id); }}
                        style={{
                            position: "absolute", top: 8, right: 8,
                            background: inReadingList ? "#d97706" : "rgba(0,0,0,0.7)",
                            border: "none", borderRadius: "50%", width: 32, height: 32,
                            cursor: "pointer", color: "white", fontSize: 14,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "background 0.2s"
                        }}
                        title={inReadingList ? "Remove from reading list" : "Add to reading list"}
                    >
                        {inReadingList ? "📚" : "➕"}
                    </button>
                    <div style={{
                        position: "absolute", top: 8, left: 8,
                        background: book.rating >= 9 ? "#16a34a" : book.rating >= 8 ? "#ca8a04" : "#dc2626",
                        borderRadius: 6, padding: "2px 7px", fontSize: 11, fontWeight: 700, color: "white"
                    }}>
                        ★ {book.rating}
                    </div>
                </div>
                <div style={{ padding: small ? "8px 6px" : "12px" }}>
                    <div style={{ color: "#f5f5f4", fontWeight: 700, fontSize: small ? 11 : 14, marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{book.title}</div>
                    <div style={{ color: "#a8a29e", fontSize: 11 }}>{book.year}</div>
                    {!small && (
                        <div style={{ marginTop: 6, display: "flex", flexWrap: "wrap", gap: 4 }}>
                            {book.genres.slice(0, 2).map(g => (
                                <span key={g} style={{ background: "#44403c", color: "#fbbf24", borderRadius: 4, padding: "2px 6px", fontSize: 10, fontWeight: 600 }}>{g}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const topRated = [...BOOKS].sort((a, b) => b.rating - a.rating).slice(0, 6);
    const recent = [...BOOKS].sort((a, b) => b.year - a.year).slice(0, 8);

    const styles = {
        app: { minHeight: "100vh", background: "#1c1917", color: "#f5f5f4", fontFamily: "'Georgia', serif, system-ui, sans-serif" },
        nav: { background: "rgba(28,25,23,0.95)", backdropFilter: "blur(10px)", borderBottom: "1px solid #44403c", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 100 },
        logo: { fontSize: 24, fontWeight: 800, fontFamily: "serif", background: "linear-gradient(135deg, #d97706, #fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", cursor: "pointer" },
        navBtn: { background: "none", border: "none", color: "#a8a29e", cursor: "pointer", padding: "6px 14px", borderRadius: 8, fontSize: 14, fontWeight: 600, transition: "all 0.2s" },
        hero: { background: "linear-gradient(135deg, #1c1917 0%, #292524 50%, #44403c 100%)", padding: "80px 24px 60px", textAlign: "center", borderBottom: "1px solid #44403c" },
        heroTitle: { fontSize: "clamp(32px, 5vw, 56px)", fontFamily: "serif", fontWeight: 900, background: "linear-gradient(135deg, #f59e0b, #fbbf24, #d97706)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 },
        section: { padding: "40px 24px", maxWidth: 1200, margin: "0 auto" },
        sectionTitle: { fontSize: 24, fontFamily: "serif", fontWeight: 800, color: "#f5f5f4", marginBottom: 20, display: "flex", alignItems: "center", gap: 10, borderBottom: "2px solid #44403c", paddingBottom: 10 },
        grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 20 },
        scrollRow: { display: "flex", gap: 16, overflowX: "auto", paddingBottom: 12, scrollbarWidth: "thin", scrollbarColor: "#d97706 transparent" },
        input: { background: "#292524", border: "1px solid #44403c", borderRadius: 8, color: "white", padding: "14px 18px", fontSize: 16, outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "inherit" },
        btn: { background: "linear-gradient(135deg, #d97706, #b45309)", border: "none", color: "white", borderRadius: 8, padding: "14px 28px", cursor: "pointer", fontWeight: 700, fontSize: 15, transition: "opacity 0.2s, transform 0.2s" },
        moodBtn: { background: "linear-gradient(135deg, #292524, #44403c)", border: "1px solid #57534e", color: "white", borderRadius: 12, padding: "16px 20px", cursor: "pointer", textAlign: "center", fontSize: 14, fontWeight: 600, transition: "all 0.2s" },
    };

    // HOME VIEW
    if (view === "home") return (
        <div style={styles.app}>
            <nav style={styles.nav}>
                <div style={styles.logo}>📚 BookAI</div>
                <div style={{ display: "flex", gap: 6 }}>
                    {["Home", "Browse", "Reading List"].map(v => (
                        <button key={v} style={{ ...styles.navBtn, color: view === v.toLowerCase() || (view === "home" && v === "Home") ? "#f59e0b" : "#a8a29e" }}
                            onClick={() => { if (v === "Browse") setView("browse"); else if (v === "Reading List") setView("readinglist"); else setView("home"); }}>
                            {v} {v === "Reading List" && readingList.length > 0 && <span style={{ background: "#d97706", borderRadius: "50%", padding: "2px 6px", fontSize: 11, color: "white", marginLeft: 4 }}>{readingList.length}</span>}
                        </button>
                    ))}
                </div>
            </nav>

            <div style={styles.hero}>
                <div style={styles.heroTitle}>Your AI Librarian</div>
                <p style={{ color: "#d6d3d1", fontSize: 18, marginBottom: 32, maxWidth: 600, margin: "0 auto 32px", lineHeight: 1.5 }}>
                    Tell us what you want to read next, and our AI will recommend the perfect books for you.
                </p>
                <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", gap: 12 }}>
                    <input
                        style={{ ...styles.input, flex: 1 }}
                        placeholder="e.g. A mystery novel set in the 1920s..."
                        value={aiPrompt}
                        onChange={e => setAiPrompt(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && getAiRecommendations(aiPrompt)}
                    />
                    <button style={styles.btn} onClick={() => getAiRecommendations(aiPrompt)} disabled={isLoading}
                        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
                        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
                        {isLoading ? "..." : "✨ Ask AI"}
                    </button>
                </div>
            </div>

            <div style={styles.section}>
                <div style={styles.sectionTitle}>🎭 Pick a Reading Mood</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 16 }}>
                    {MOODS.map(mood => (
                        <button key={mood.label} style={{ ...styles.moodBtn, border: activeMood === mood.label ? "2px solid #f59e0b" : "1px solid #57534e", background: activeMood === mood.label ? "linear-gradient(135deg, #4d2c0b, #291a0c)" : "linear-gradient(135deg, #292524, #1c1917)" }}
                            onClick={() => handleMoodSelect(mood)}
                            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                            <div style={{ fontSize: 28, marginBottom: 8 }}>{mood.emoji}</div>
                            {mood.label}
                        </button>
                    ))}
                </div>
            </div>

            <div style={styles.section}>
                <div style={styles.sectionTitle}>⭐ Critically Acclaimed</div>
                <div style={styles.grid}>
                    {topRated.map(b => <BookCard key={b.id} book={b} />)}
                </div>
            </div>

            <div style={{ ...styles.section, borderTop: "1px solid #44403c" }}>
                <div style={styles.sectionTitle}>🕰️ Classics by Year</div>
                <div style={styles.scrollRow}>
                    {recent.map(b => <BookCard key={b.id} book={b} size="small" />)}
                </div>
            </div>
        </div>
    );

    // BROWSE VIEW
    if (view === "browse") return (
        <div style={styles.app}>
            <nav style={styles.nav}>
                <div style={styles.logo} onClick={() => setView("home")}>📚 BookAI</div>
                <div style={{ display: "flex", gap: 6 }}>
                    {["Home", "Browse", "Reading List"].map(v => (
                        <button key={v} style={{ ...styles.navBtn, color: v === "Browse" ? "#f59e0b" : "#a8a29e" }}
                            onClick={() => { if (v === "Home") setView("home"); else if (v === "Reading List") setView("readinglist"); }}>
                            {v} {v === "Reading List" && readingList.length > 0 && <span style={{ background: "#d97706", borderRadius: "50%", padding: "2px 6px", fontSize: 11, color: "white", marginLeft: 4 }}>{readingList.length}</span>}
                        </button>
                    ))}
                </div>
            </nav>
            <div style={styles.section}>
                <div style={styles.sectionTitle}>📖 Library Catalog</div>
                <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
                    <input style={{ ...styles.input, maxWidth: 350 }} placeholder="Search books by title..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                    <select style={{ ...styles.input, maxWidth: 200 }} value={filterGenre} onChange={e => setFilterGenre(e.target.value)}>
                        {allGenres.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>
                <div style={{ color: "#a8a29e", fontSize: 14, marginBottom: 20 }}>{filteredBooks.length} books found</div>
                <div style={styles.grid}>
                    {filteredBooks.map(b => <BookCard key={b.id} book={b} />)}
                </div>
            </div>
        </div>
    );

    // READING LIST VIEW
    if (view === "readinglist") {
        const rlBooks = BOOKS.filter(b => readingList.includes(b.id));
        return (
            <div style={styles.app}>
                <nav style={styles.nav}>
                    <div style={styles.logo} onClick={() => setView("home")}>📚 BookAI</div>
                    <div style={{ display: "flex", gap: 6 }}>
                        {["Home", "Browse", "Reading List"].map(v => (
                            <button key={v} style={{ ...styles.navBtn, color: v === "Reading List" ? "#f59e0b" : "#a8a29e" }}
                                onClick={() => { if (v === "Home") setView("home"); else if (v === "Browse") setView("browse"); }}>
                                {v} {v === "Reading List" && readingList.length > 0 && <span style={{ background: "#d97706", borderRadius: "50%", padding: "2px 6px", fontSize: 11, color: "white", marginLeft: 4 }}>{readingList.length}</span>}
                            </button>
                        ))}
                    </div>
                </nav>
                <div style={styles.section}>
                    <div style={styles.sectionTitle}>📚 My Reading List</div>
                    {rlBooks.length === 0 ? (
                        <div style={{ textAlign: "center", padding: 80, color: "#a8a29e" }}>
                            <div style={{ fontSize: 64, marginBottom: 16 }}>📖</div>
                            <div style={{ fontSize: 22, fontFamily: "serif", marginBottom: 12 }}>Your reading list is empty</div>
                            <div style={{ fontSize: 16 }}>Click ➕ on any book to save it for later</div>
                            <button style={{ ...styles.btn, marginTop: 24, padding: "12px 24px" }} onClick={() => setView("browse")}>Browse Library</button>
                        </div>
                    ) : (
                        <div style={styles.grid}>
                            {rlBooks.map(b => <BookCard key={b.id} book={b} />)}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // AI RECOMMENDATIONS VIEW
    if (view === "recommend") return (
        <div style={styles.app}>
            <nav style={styles.nav}>
                <div style={styles.logo} onClick={() => setView("home")}>📚 BookAI</div>
                <button style={styles.navBtn} onClick={() => setView("home")}>← Back to Home</button>
            </nav>
            <div style={styles.section}>
                <div style={styles.sectionTitle}>✨ The Librarian Recommends...</div>
                <div style={{ background: "#292524", borderRadius: 12, padding: 20, marginBottom: 30, borderLeft: "4px solid #f59e0b" }}>
                    <div style={{ color: "#a8a29e", fontSize: 14, marginBottom: 8, fontStyle: "italic" }}>Your request:</div>
                    <div style={{ color: "#f5f5f4", fontSize: 18, fontFamily: "serif" }}>"{aiPrompt}"</div>
                </div>
                {isLoading ? (
                    <div style={{ textAlign: "center", padding: 80 }}>
                        <div style={{ fontSize: 56, marginBottom: 20, animation: "spin 2s linear infinite" }}>📚</div>
                        <div style={{ color: "#a8a29e", fontSize: 18 }}>The librarian is searching the archives...</div>
                        <style>{`@keyframes spin { 0 % { transform: rotateY(0deg) } 100 % { transform: rotateY(360deg) } } `}</style>
                    </div>
                ) : aiRecs ? (
                    <>
                        {aiRecs.summary && (
                            <div style={{ background: "linear-gradient(135deg, #422006, #291a0c)", borderRadius: 12, padding: 20, marginBottom: 30, border: "1px solid #78350f" }}>
                                <span style={{ color: "#fbbf24", fontWeight: 700, fontSize: 15, marginRight: 8 }}>🤖 AI says:</span>
                                <span style={{ color: "#fcd34d", fontSize: 16, lineHeight: 1.5 }}>{aiRecs.summary}</span>
                            </div>
                        )}
                        <div style={styles.grid}>
                            {aiRecs.books.map(b => <BookCard key={b.id} book={b} />)}
                        </div>
                    </>
                ) : null}
            </div>
        </div>
    );

    // BOOK DETAIL VIEW
    if (view === "detail" && selectedBook) {
        const b = selectedBook;
        const isRL = readingList.includes(b.id);
        return (
            <div style={styles.app}>
                <nav style={styles.nav}>
                    <div style={styles.logo} onClick={() => setView("home")}>📚 BookAI</div>
                    <button style={styles.navBtn} onClick={() => setView("home")}>← Home</button>
                </nav>
                <div style={{ background: `linear - gradient(to bottom, rgba(28, 25, 23, 0.8), #1c1917), url(${COVER_IMAGE}${b.cover}) center / cover`, minHeight: 400, padding: "50px 24px 30px" }}>
                    <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", gap: 40, flexWrap: "wrap", alignItems: "flex-start" }}>
                        <img src={coverUrl(b)} alt={b.title} onError={() => handleImgError(b.id)}
                            style={{ width: 220, borderRadius: 8, boxShadow: "0 20px 50px rgba(0,0,0,0.7)", flexShrink: 0, border: "2px solid #44403c" }} />
                        <div style={{ flex: 1, minWidth: 250, padding: "10px 0" }}>
                            <h1 style={{ fontSize: "clamp(28px, 5vw, 46px)", fontFamily: "serif", fontWeight: 900, margin: "0 0 12px", color: "white", lineHeight: 1.1 }}>{b.title}</h1>
                            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", marginBottom: 20 }}>
                                <span style={{ color: "#d6d3d1", fontSize: 16, fontWeight: 600 }}>Published {b.year}</span>
                                <span style={{ color: "#a8a29e" }}>|</span>
                                <StarRating rating={b.rating} />
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                                {b.genres.map(g => <span key={g} style={{ background: "rgba(68, 64, 60, 0.8)", backdropFilter: "blur(4px)", color: "#fcd34d", border: "1px solid #78350f", borderRadius: 20, padding: "6px 14px", fontSize: 13, fontWeight: 700 }}>{g}</span>)}
                            </div>
                            <p style={{ color: "#f5f5f4", fontSize: 18, lineHeight: 1.7, marginBottom: 32, maxWidth: 800, fontFamily: "serif" }}>{b.overview}</p>
                            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                                <button onClick={() => toggleReadingList(b.id)} style={{ ...styles.btn, background: isRL ? "linear-gradient(135deg, #16a34a, #15803d)" : "linear-gradient(135deg, #d97706, #b45309)" }}>
                                    {isRL ? "✓ On Reading List" : "➕ Add to Reading List"}
                                </button>
                                <button onClick={() => { setAiPrompt(`I loved the book ${b.title} and want to read more like it`); getAiRecommendations(`I loved ${b.title} (${b.genres.join(", ")}) and want similar books`); }} style={{ ...styles.btn, background: "linear-gradient(135deg, #7c3aed, #5b21b6)" }}>
                                    ✨ More Like This
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ ...styles.section, maxWidth: 1000, margin: "0 auto", paddingTop: 10 }}>
                    <div style={styles.sectionTitle}>🎯 Similar Books</div>
                    {isLoading ? (
                        <div style={{ color: "#a8a29e", textAlign: "center", padding: 40, fontSize: 18 }}>Finding similar books...</div>
                    ) : (
                        <div style={styles.scrollRow}>
                            {recommendations.map(r => <BookCard key={r.id} book={r} size="small" />)}
                            {recommendations.length === 0 && <div style={{ color: "#78716c", padding: 20 }}>No recommendations found</div>}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return null;
}
