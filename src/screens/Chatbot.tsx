import { useState, useRef, useEffect } from "react";
import { useApp } from "../AppContext";
import { tr } from "../data/i18n";
import BottomNav from "../components/BottomNav";
import { useNavigate } from "react-router-dom";

interface Message { id: number; text: string; from: "user" | "bot"; }

const SUGGESTIONS_AR = [
  "ما هو الفضاء الخارجي؟",
  "كم عدد الكواكب في مجموعتنا الشمسية؟",
  "ما هو القمر؟",
  "متى أطلقت السعودية أول قمر صناعي؟",
];
const SUGGESTIONS_EN = [
  "What is outer space?",
  "How many planets are in our solar system?",
  "What is the Moon?",
  "When did Saudi Arabia launch its first satellite?",
];

const ANSWERS_AR: Record<string, string> = {
  "ما هو الفضاء الخارجي؟": "الفضاء الخارجي هو المنطقة الشاسعة خارج الغلاف الجوي للأرض، تمتد إلى ما لا نهاية وتحتوي على المجرات والنجوم والكواكب.",
  "كم عدد الكواكب في مجموعتنا الشمسية؟": "تحتوي مجموعتنا الشمسية على 8 كواكب: عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، ونبتون.",
  "ما هو القمر؟": "القمر هو القمر الطبيعي الوحيد للأرض، وأكبر جرم سماوي يمكن رؤيته بالعين المجردة في سماء الليل.",
  "متى أطلقت السعودية أول قمر صناعي؟": "أطلقت المملكة قمرها الصناعي الأول SaudiSat-1 في 26 سبتمبر 2000 من قاعدة بايكونور في كازاخستان، وكان مشروعاً لجامعة الملك عبدالعزيز.",
};
const ANSWERS_EN: Record<string, string> = {
  "What is outer space?": "Outer space is the vast expanse beyond Earth's atmosphere, extending to infinity and containing galaxies, stars, and planets.",
  "How many planets are in our solar system?": "Our solar system has 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.",
  "What is the Moon?": "The Moon is Earth's only natural satellite and the largest celestial body visible to the naked eye in the night sky.",
  "When did Saudi Arabia launch its first satellite?": "Saudi Arabia launched its first satellite, SaudiSat-1, on 26 September 2000 from Baikonur Cosmodrome, Kazakhstan. It was developed by King Abdulaziz University.",
};

let nextId = 1;

export default function Chatbot() {
  const { lang } = useApp();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: nextId++,
      text: lang === "ar"
        ? "مرحباً! أنا مساعدك الذكي للفضاء. كيف أستطيع مساعدتك اليوم؟"
        : "Hello! I'm your space smart assistant. How can I help you today?",
      from: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const suggestions = lang === "ar" ? SUGGESTIONS_AR : SUGGESTIONS_EN;
  const answers = lang === "ar" ? ANSWERS_AR : ANSWERS_EN;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = { id: nextId++, text, from: "user" };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    setTimeout(() => {
      const reply = answers[text] ??
        (lang === "ar"
          ? "شكراً على سؤالك! لا يزال قاعدة بياناتي قيد التطوير. جرّب إحدى الأسئلة المقترحة."
          : "Thanks for your question! My database is still growing. Try one of the suggested questions.");
      setMessages((m) => [...m, { id: nextId++, text: reply, from: "bot" }]);
    }, 600);
  }

  return (
    <div className="screen-enter" style={{
      width: "100%",
      height: "100%",
      background: "var(--gradient-bg)",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* header */}
      <div style={{
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "var(--bg-page)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border-subtle)",
        boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
        flexShrink: 0,
      }}>
        <button
          onClick={() => navigate("/home")}
          style={{
            background: "none",
            border: "none",
            color: "var(--text-muted)",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          ←
        </button>
        <span style={{ fontSize: 22 }}>🤖</span>
        <div>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>
            {tr("chatTitle", lang)}
          </p>
          <p style={{ fontSize: 10, color: "var(--accent-purple)" }}>● متصل · Online</p>
        </div>
      </div>

      {/* messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: "flex",
              justifyContent: msg.from === "user" ? (lang === "ar" ? "flex-start" : "flex-end") : (lang === "ar" ? "flex-end" : "flex-start"),
            }}
          >
            <div style={{
              maxWidth: "78%",
              padding: "10px 14px",
              borderRadius: msg.from === "bot" ? "var(--radius-md) var(--radius-md) 4px var(--radius-md)" : "var(--radius-md) var(--radius-md) var(--radius-md) 4px",
              background: msg.from === "bot" ? "#f5f3ff" : "var(--gradient-btn)",
              border: msg.from === "bot" ? "1px solid var(--border-purple)" : "none",
              fontSize: 13,
              color: msg.from === "bot" ? "var(--text-primary)" : "#ffffff",
              lineHeight: 1.6,
              fontFamily: "var(--font-body)",
            }}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* suggestions */}
      <div style={{
        padding: "8px 16px 4px",
        display: "flex",
        gap: 8,
        overflowX: "auto",
        flexShrink: 0,
      }}>
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => sendMessage(s)}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-purple)",
              borderRadius: "var(--radius-full)",
              color: "var(--text-secondary)",
              fontSize: 11,
              fontFamily: "var(--font-body)",
              padding: "6px 12px",
              whiteSpace: "nowrap",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* input bar */}
      <div style={{
        padding: "10px 16px 14px",
        display: "flex",
        gap: 10,
        alignItems: "center",
        background: "var(--bg-page)",
        borderTop: "1px solid var(--border-subtle)",
        boxShadow: "0 -2px 12px rgba(124,58,237,0.06)",
        flexShrink: 0,
        paddingBottom: "calc(14px + var(--nav-h))",
      }}>
        <div style={{
          flex: 1,
          background: "var(--bg-card)",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "var(--radius-full)",
          display: "flex",
          alignItems: "center",
          padding: "0 14px",
          gap: 8,
        }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder={tr("chatPlaceholder", lang)}
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              color: "var(--text-primary)",
              fontFamily: "var(--font-body)",
              fontSize: 13,
              padding: "10px 0",
              direction: lang === "ar" ? "rtl" : "ltr",
            }}
          />
          <button
            onClick={() => {}}
            style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 16, cursor: "pointer" }}
          >
            🎤
          </button>
        </div>
        <button
          onClick={() => sendMessage(input)}
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "var(--gradient-btn)",
            border: "none",
            color: "#fff",
            fontSize: 18,
            cursor: "pointer",
            flexShrink: 0,
            boxShadow: "var(--shadow-btn)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ↑
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
