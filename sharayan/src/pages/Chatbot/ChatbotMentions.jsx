import React, { useEffect, useRef, useState } from "react";
import SendIcon from "../../assets/icon/chatbot/SendIcon";
import { MentionsIcon } from "../../assets/icon";
import Left from "../../assets/icon/chatbot/Left";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { axiosReq } from "../../commons/axiosReq";

// ⬇️ برای تست صفحه‌ی پُر، این را true بگذار. برای اتصال واقعی false کن.
const DEMO = true;

const ChatbotMentions = () => {
  const { sessionId: routeSessionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const recommendationsFromState = location?.state?.recommendations || "";

  const listRef = useRef(null);
  const endRef  = useRef(null);

  // UI states
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [messagesLoading, setMessagesLoading] = useState(false);

  // Data
  const [sessions, setSessions] = useState([]);   // [{id, dateFa, title, updatedAt}]
  const [activeSessionId, setActiveSessionId] = useState(routeSessionId || null);
  const [messages, setMessages] = useState([
    { text: "سلام! اینجا خلاصه‌ی پیام‌های کاربران را می‌بینی و می‌تونی با بات گفتگو کنی 😊", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  // ---------- خلاصهٔ جلسه ----------
  const fetchSessionSummary = async (sid) => {
    if (DEMO) {
      const summaries = {
        "1404-05-27": {
          text: "سلام! من اینجا هستم تا خلاصه‌ای از پیام‌های جمع‌آوری شده را به شما نمایش دهم.اگر سوالی دارید از من بپرسید!. 😊",
    
        },
        "1404-05-26": {
          text: "سلام! من اینجا هستم تا خلاصه‌ای از پیام‌های جمع‌آوری شده را به شما نمایش دهم.اگر سوالی دارید از من بپرسید!. 😊",
      
        },
        "1404-05-25": {
          text: "سلام! من اینجا هستم تا خلاصه‌ای از پیام‌های جمع‌آوری شده را به شما نمایش دهم.اگر سوالی دارید از من بپرسید!. 😊",
   
        }
      };
      return summaries[sid] || { text: "هنوز خلاصه‌ای ثبت نشده است." };
    } else {
      const res = await axiosReq(`chat_sessions/${sid}/summary`, "get");
      return res?.data || { text: "" };
    }
  };

  // ---------- لیست جلسات ----------
  const fetchSessions = async () => {
    setSessionsLoading(true);
    try {
      if (DEMO) {
        const list = [
          { id: "1404-05-27", dateFa: "1404/05/27", title: "بازخورد امروز", updatedAt: new Date().toISOString() },
          { id: "1404-05-26", dateFa: "1404/05/26", title: "سوالات دیروز", updatedAt: new Date(Date.now()-86400000).toISOString() },
          { id: "1404-05-25", dateFa: "1404/05/25", title: "مکالمات کمپین", updatedAt: new Date(Date.now()-2*86400000).toISOString() },
        ];
        setSessions(list);
        if (!routeSessionId) {
          setActiveSessionId(list[0].id);
          navigate(`/dashboard/chatbotMentions/${list[0].id}`, { replace: true });
        }
      } else {
        const res = await axiosReq("chat_sessions", "get");
        const list = Array.isArray(res?.data) ? res.data : [];
        setSessions(list);
        if (!routeSessionId && list[0]?.id) {
          setActiveSessionId(list[0].id);
          navigate(`/dashboard/chatbotMentions/${list[0].id}`, { replace: true });
        }
      }
    } catch (e) {
      console.error("خطا در دریافت لیست جلسات:", e);
    } finally {
      setSessionsLoading(false);
    }
  };

  // ---------- پیام‌های جلسه ----------
  const fetchMessages = async (sid) => {
    if (!sid) return;
    setMessagesLoading(true);
    try {
      let normalized = [];
      if (DEMO) {
        const demoMsgs = {
          "1404-05-27": [
            { sender: "user", text: "سلام، وضعیت ارسال سفارش‌های امروز چطوره؟", time: new Date().toISOString() },
            { sender: "bot",  text: "پاسخ: ۱۲ سفارش با تاخیر یک‌روزه. پیامک وضعیت سفارش پیشنهاد شد.", time: new Date().toISOString() },
          ],
          "1404-05-26": [
            { sender: "user", text: "کاربران درباره قیمت‌گذاری چی گفتن؟" },
            { sender: "bot",  text: "پاسخ: نیاز به بنر قیمت لحظه‌ای و به‌روزرسانی FAQ مطرح شد." },
          ],
          "1404-05-25": [
            { sender: "user", text: "بسته‌بندی جدید بازخورد داشت؟" },
            { sender: "bot",  text: "پاسخ: بازخورد مثبت زیاد و ۳ گزارش پارگی در شهرستان‌ها." },
          ],
        };
        normalized = demoMsgs[sid] || [];
      } else {
        const res = await axiosReq(`chat_sessions/${sid}/messages`, "get");
        const arr = Array.isArray(res?.data) ? res.data : [];
        normalized = arr.map(m => ({
          sender: m.role === "user" ? "user" : "bot",
          text: m.text,
          time: m.createdAt
        }));
      }

      // ⬇️ «خلاصه» را به عنوان اولین پیام اضافه کن
      const sum = await fetchSessionSummary(sid);
      const summaryBubble = {
        sender: "bot",
        type: "summary",
        text: sum.text,
        topics: sum.topics,
        stats: sum.stats
      };

      setMessages([
        summaryBubble,
        ...(normalized.length
          ? normalized
          : [{ text: "هنوز پیامی در این جلسه ثبت نشده؛ پیام بفرستید.", sender: "bot" }])
      ]);
    } catch (e) {
      console.error("خطا در دریافت پیام‌های جلسه:", e);
      setMessages([{ text: "خطا در دریافت پیام‌ها.", sender: "bot" }]);
    } finally {
      setMessagesLoading(false);
    }
  };

  // Mount
  useEffect(() => {
    (async () => {
      await fetchSessions();
      setLoading(false);
    })();
  }, []);

  // تغییر جلسه بر اساس route
  useEffect(() => {
    if (!routeSessionId) return;
    setActiveSessionId(routeSessionId);
    fetchMessages(routeSessionId);
  }, [routeSessionId]);

  // اگر از صفحه دیگر ریکامندیشن آمد (اختیاری)
  useEffect(() => {
    if (Array.isArray(recommendationsFromState) && recommendationsFromState.length > 0) {
      const recs = recommendationsFromState.map(item => ({
        sender: "bot",
        text: { city: item.city, description: item.description },
        type: "recommendations"
      }));
      setMessages(prev => [...prev, ...recs]);
    }
  }, []);

  // اسکرول به انتها
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  const handleSend = async () => {
    const val = (input || "").trim();
    if (!val) return;

    setSending(true);
    const userMsg = { text: val, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      if (DEMO) {
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            { text: "خلاصه: " + (val.length > 50 ? val.slice(0, 50) + "…" : val) + " | پاسخ نمونه.", sender: "bot" }
          ]);
          setSending(false);
        }, 450);
        return;
      }

      const res = await axiosReq(`chat_sessions/${activeSessionId}/messages`, "post", { text: val });
      const botText = res?.data?.assistantReply?.text || res?.data?.answer || "پاسخی دریافت نشد.";
      setMessages(prev => [...prev, { text: botText, sender: "bot" }]);
    } catch (e) {
      console.error("خطا در ارسال:", e);
      setMessages(prev => [...prev, { text: "ارسال ناموفق بود. دوباره تلاش کنید.", sender: "bot" }]);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // UI
  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-IRANYekanExtra text-secondColor mb-2">⏳ در حال بارگذاری…</p>
          <p className="text-sm text-gray-500 font-IRANYekanBold">لطفاً صبر کنید.</p>
        </div>
      </div>
    );
  }

  const isActive = (sid) => sid === activeSessionId;

  return (
    <div className="min-h-screen h-full flex flex-col lg:h-full items-start bg-gray-100 px-4 py-6">
      <div className="w-[80%] mx-auto lg:w-full ">
        <div className="grid grid-cols-5 gap-2 w-full">
          {/* تاریخچه جلسات */}
          <div className="col-span-1">
            <div className="bg-white rounded-3xl shadow-lg w-full mx-auto min-h-[550px]">
              <div className="py-3 px-4 flex items-center w-full border-b border-silvers bg-secondColor rounded-t-3xl">
                <MentionsIcon width="30px" height="30px" fill="#fff"/>
                <span className="font-IRANYekanExtra mr-2 text-white">تاریخچه چت‌ها</span>
              </div>

              <div className="h-full overflow-y-auto max-h-[500px]">
                {sessionsLoading && <div className="p-4 text-gray-500 text-sm">… درحال دریافت جلسات</div>}
                {!sessionsLoading && sessions.length === 0 && <div className="p-4 text-gray-500 text-sm">هنوز گفتگویی ندارید.</div>}

                {sessions.map(s => (
                  <div
                    key={s.id}
                    onClick={() => navigate(`/dashboard/chatbotMentions/${s.id}`)}
                    className={`flex items-center p-4 justify-between w-full border-b border-b-[#dfdfdf] hover:bg-gray-50 cursor-pointer ${isActive(s.id) ? "bg-gray-50" : ""}`}
                  >
                    <span className="text-black font-IRANYekanBold">{s.dateFa || s.title || "بدون عنوان"}</span>
                    <Left/>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* چت */}
          <div className="col-span-4">
            <div className="bg-white rounded-3xl shadow-lg p-8 w-full mx-auto min-h-[500px]" id="chatBack">
              <div ref={listRef} className="w-full flex-1 overflow-y-auto p-4 space-y-3 h-[450px] min-h-[450px]">
                {messagesLoading ? (
                  <div className="text-gray-500 text-sm">… در حال دریافت پیام‌ها</div>
                ) : (
                  messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                      {msg.type === "summary" ? (
                        <div className="bg-cg text-gray-700 text-sm p-3 rounded-xl space-y-4 max-w-[75%]">
                         
                          <div className="text-sm text-gray-700 whitespace-pre-line font-IRANYekanMedium">{msg.text}</div>
                        
                          
                        </div>
                      ) : msg.type === "recommendations" ? (
                        <div className="bg-cg text-gray-700 text-sm p-3 rounded-xl space-y-4 max-w-[75%]">
                          <div style={{ marginBottom: "1.5rem" }}>
                            <h2 className="font-bold text-[#265069]">{msg?.text?.city}</h2>
                            <p className="whitespace-pre-line font-IRANYekanMedium">{msg?.text?.description}</p>
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`max-w-[75%] px-4 py-2 text-sm font-IRANYekanMedium ${
                            msg.sender === "user"
                              ? "bg-cb text-blue-800 rounded-tr-xl rounded-tl-xl rounded-br-xl rounded-bl-sm"
                              : "bg-cg text-gray-700 rounded-tl-xl rounded-bl-xl rounded-tr-xl rounded-br-sm"
                          }`}
                        >
                          {msg.text}
                        </div>
                      )}
                    </div>
                  ))
                )}
                <div ref={endRef} />
              </div>

              <div className="w-full mt-4 flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="پیام خود را بنویسید..."
                  className="font-IRANYekanMedium flex-1 border border-[#0b94ca] rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b94ca]"
                />
                <button
                  onClick={handleSend}
                  disabled={sending} // فقط هنگام ارسال غیرفعال می‌شود
                  className="bg-[#0b94ca] p-2 rounded-full text-white hover:bg-[#087cad] disabled:opacity-50"
                >
                  <SendIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[80%] mx-auto lg:w-full">
        <Link to={'/dashboard/mentions'} className="flex items-center justify-end font-IRANYekanBold mt-2 text-[#265069]">
          بازگشت به عقب
          <Left/>
        </Link>
      </div>
    </div>
  );
};

export default ChatbotMentions;
