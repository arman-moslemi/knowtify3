import React, { useEffect, useRef, useState } from "react";
import SendIcon from "../../assets/icon/chatbot/SendIcon";
import { MentionsIcon } from "../../assets/icon";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { axiosReq } from "../../commons/axiosReq";
import { BeatLoader } from "react-spinners";
import logho from '../../assets/load.gif'
import { ButtonMain, MainModal } from "../../components";
import Cookies from "universal-cookie";
import MentionCardChatBot from "../../components/Dashboard/Mentions/MentionCardChatBot";
// ⬇️ برای تست صفحه‌ی پُر، این را true بگذار. برای اتصال واقعی false کن.
import { useTranslation } from "react-i18next";
const DEMO = true;

const ChatbotMentions = () => {
  const { t, i18n } = useTranslation("chatbot");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  const { sessionId: routeSessionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const recommendationsFromState = location?.state?.recommendations || "";

  const listRef = useRef(null);
  const endRef = useRef(null);
  const [summary, setSummary] = useState("");
  const [analysis, setAnalysis] = useState("");
  // UI states
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [messagesLoading, setMessagesLoading] = useState(false);

  // Data
  const [sessions, setSessions] = useState([]);   // [{id, dateFa, title, updatedAt}]
  const [activeSessionId, setActiveSessionId] = useState(routeSessionId || null);
  const [messages, setMessages] = useState([
    { text: t('intro.assistantGreeting'), sender: "assistant" }
  ]);
  const [mentions, setMentions] = useState([

  ])
  const [input, setInput] = useState("");
  const openModal = () => {
    setShowModal(true)

  }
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
      return summaries[sid] || { text: t('summary.none') };
    } else {
      const res = await axiosReq(`chat_sessions/${sid}/summary`, "get");
      return res?.data || { text: "" };
    }
  };

  // ---------- لیست جلسات ----------
  // const fetchSessions = async () => {
  //   setSessionsLoading(true);
  //   try {
  //     if (DEMO) {
  //     //   const list = [
  //     //     { id: "1404-05-27", dateFa: "1404/05/27", title: "بازخورد امروز", updatedAt: new Date().toISOString() },
  //     //     { id: "1404-05-26", dateFa: "1404/05/26", title: "سوالات دیروز", updatedAt: new Date(Date.now()-86400000).toISOString() },
  //     //     { id: "1404-05-25", dateFa: "1404/05/25", title: "مکالمات کمپین", updatedAt: new Date(Date.now()-2*86400000).toISOString() },
  //     //   ];
  //     //   setSessions(list);
  //     //   if (!routeSessionId) {
  //     //     setActiveSessionId(list[0].id);
  //     //     navigate(`/dashboard/chatbotMentions/${list[0].id}`, { replace: true });
  //     //   }
  //     // } else {
  //       const res = await axiosReq("chat_sessions", "get");
  //       const list = Array.isArray(res?.data) ? res.data : [];
  //       setSessions(list);
  //       if (!routeSessionId && list[0]?.id) {
  //         setActiveSessionId(list[0].id);
  //         navigate(`/dashboard/chatbotMentions/${list[0].id}`, { replace: true });
  //       }
  //     }
  //   } catch (e) {
  //     console.error("خطا در دریافت لیست جلسات:", e);
  //   } finally {
  //     setSessionsLoading(false);
  //   }
  // };

  // ---------- پیام‌های جلسه ----------

  const TypingLoader = () => (
    <div className="flex space-x-1 items-center">
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-400"></span>
    </div>
  );

  const fetchMessages = async () => {
    setMessagesLoading(true); // بهتره true بشه
    try {
      let summaryText = "";
      let analysisText = "";

      let normalized = [];
      let mentionList = [];
      if (DEMO) {
        setLoading(false);
        // اگر حالت دموه، می‌تونی اینجا نمونه بسازی یا از API واقعی رد شی
        const cookies = new Cookies();
        const id = cookies.get("projectId");
        const res = await axiosReq(`alert/opinion/${id}`, "get");

        const arr = Array.isArray(res?.data?.messages) ? res.data.messages : [];
        normalized = arr.map(m => ({
          sender: m.role === "user" ? "user" : "assistant",
          text: m.content ?? "",
        }));

        const rawSummary = res?.data?.alert_summary;
        console.log(rawSummary);
        if (typeof rawSummary === "string") {
          summaryText = rawSummary;
        } else if (Array.isArray(rawSummary)) {
          summaryText = rawSummary
            .map(x => typeof x === "string" ? x : (x?.alert_summary || x?.summary || x?.text || ""))
            .filter(Boolean)
            .join("\n\n");
        } else if (rawSummary && typeof rawSummary === "object") {
          summaryText = rawSummary.alert_summary || rawSummary.summary || rawSummary.text || "";
        }

        setSummary(summaryText || "");


        const rawAnalis = res?.data?.alert_analysis;
        console.log(rawAnalis);
        if (typeof rawAnalis === "string") {
          analysisText = rawAnalis;
        } else if (Array.isArray(rawAnalis)) {
          analysisText = rawAnalis
            .map(x => typeof x === "string" ? x : (x?.alert_analysis || ""))
            .filter(Boolean)
            .join("\n\n");
        } else if (rawAnalis && typeof rawAnalis === "object") {
          analysisText = rawAnalis.alert_analysis || "";
        }

        setAnalysis(analysisText || "");



        const mentionArr = Array.isArray(res?.data?.relevant_mentions) ? res.data.relevant_mentions : [];
        mentionList = mentionArr.map(r => ({
          title: r.title,
          description: r.description,
          sourceDescription: r.short_description,
          sourceUrl: r.url,
          publishedAt: r.published_at,
          sourceType: r.source_type,
          sourceName: r.source_name == "نام کاربر ناشناخته" ? "unknown user" : r.source_name,
          sentiment: r.sentiment,
          favourite: r.favourite,
          tags: r.tags,
          likes: r.likes,
          commentsCount: r.comments_count,
          shares: r.shares,
          authorName: r.author_name ? r.author_name : "unknown user",
          authorUrl: r.author_url,
          authorScore: r.author_score,
          authorFollowers: r.author_followers,

        }));
      }
      setMentions(
        mentionList.length
          ? mentionList
          : []
        // یا:
        // : [{ title: "تست", description: "فعلاً موردی برنگشته."}]
      );
      // ✅ مهم: آرایه را بدون «پخش» ست کن
      setMessages(
        normalized.length
          ? normalized
          : [{ text: t('messages.empty'), sender: "assistant" }]
      );

    } catch (e) {
      console.error("خطا در دریافت پیام ها", e);
      setMessages([{ text: "خطا در دریافت پیام‌ها.", sender: "assistant" }]); // آرایه بماند
      setMentions([]);
    } finally {
      setMessagesLoading(false);
    }
  };


  // Mount
  // useEffect(() => {
  //   (async () => {
  //     // await fetchSessions();
  //     setLoading(false);
  //   })();
  // }, []);

  // تغییر جلسه بر اساس route
  useEffect(() => {
    // if (!routeSessionId) return;
    // setActiveSessionId(routeSessionId);
    fetchMessages();
  }, []);

  // اگر از صفحه دیگر ریکامندیشن آمد (اختیاری)
  // useEffect(() => {
  //   if (Array.isArray(recommendationsFromState) && recommendationsFromState.length > 0) {
  //     const recs = recommendationsFromState.map(item => ({
  //       sender: "assistant",
  //       text: { city: item.city, description: item.description },
  //       type: "recommendations"
  //     }));
  //     setMessages(prev => [...prev, ...recs]);
  //   }
  // }, []);

  // اسکرول به انتها
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  const handleSend = async (e) => {
    e?.preventDefault?.();
    const val = (input || "").trim();
    if (!val || sending) return;

    setSending(true);
    setMessages(prev => [...prev, { text: val, sender: "user" }]);
    setInput("");

    try {
      const cookies = new Cookies();
      const alertId = cookies.get("projectId"); // یا routeSessionId اگر لازم داری
      if (!alertId) throw new Error("alert-id (projectId) یافت نشد.");

      // ✅ اندپوینت درست
      const response = await axiosReq(`alert/chat/${alertId}`, "post", {
        // اگر بک‌اند فقط یک کلید خاص می‌خواهد، همان را بگذار (مثلاً message)
        prompt: val,
        message: val,
        text: val,
      });

      const data = response?.data || {};
      // برای دیباگ: ببین چه کلیدهایی می‌آید
      // console.log("chat response:", data);

      // ✅ اول متن پاسخ را از کلید درست بخوان
      const botText =
        data?.system_response ??
        data?.answer ??
        data?.reply ??
        data?.message ??
        data?.text ??
        null;

      if (botText) {
        setMessages(prev => [...prev, { text: botText, sender: "assistant" }]);
      }

      // ✅ اگر ریکامندیشن‌ها آمده
      if (Array.isArray(data?.recommendations) && data.recommendations.length) {
        const recBubbles = data.recommendations.map(item => ({
          sender: "assistant",
          type: "recommendations",
          text: {
            city: item.city,
            description: item.description,
          },
        }));
        setMessages(prev => [...prev, ...recBubbles]);
      }

      // اگر هیچ‌کدام نبود، پیام پیش‌فرض بده
      if (!botText && !(Array.isArray(data?.recommendations) && data.recommendations.length)) {
        setMessages(prev => [...prev, { text: t('messages.noResponse'), sender: "assistant" }]);
      }

    } catch (err) {
      console.error(t('messages.serverError'), err?.response || err);
      setMessages(prev => [
        ...prev,
        { text: t('messages.serverError')`${err?.response?.status ? ` (${err.response.status})` : ""}.`, sender: "assistant" },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter")
      handleSend();
  };
  const [summaryModalOpen, setSummaryModalOpen] = useState(false);
  const summaryBubbleRef = useRef(null);
  const analysisBubbleRef = useRef(null);

  // UI
  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-IRANYekanExtra text-secondColor mb-2">{t('loading.page.title')}</p>
          <p className="text-sm text-gray-500 font-IRANYekanBold">{t('loading.page.subtitle')}</p>
        </div>
      </div>
    );
  }

  const isActive = (sid) => sid === activeSessionId;
  const truncate = (txt = "", n = 110) => (txt.length > n ? txt.slice(0, n) + "…" : txt);

  return (
    <div className="min-h-screen h-full flex flex-col lg:h-full items-start bg-gray-100 px-4 py-6">
      <div className="w-[80%] mx-auto flex items-center justify-between lg:w-full mb-5">
        <div className="w-[120px] h-[40px]">
          <ButtonMain btFunction={openModal}>
            {t('buttons.viewMentions')}
          </ButtonMain>
        </div>
        {
          showModal && (
            <MainModal
              w={"60%"}
              title={t('modal.mentionsTitle')}
              setShowModal={setShowModal}
              buttonName={null}
            >
              <div className="border-t border-t-bgGray mt-2">

                {/* عنوان و تعداد */}
                <div className="flex items-center justify-between py-3">

                  <span className={`text-xs ${isFA ? "font-IRANYekanBold" : "font-TimesNewRoman"} bg-[#0b94ca]/10 text-[#0b94ca] px-2 py-1 rounded-full`}>
                    {Array.isArray(mentions) ? mentions.length : 0} {t('modal.countLabel')}
                  </span>
                </div>

                {/* لیست */}
                {messagesLoading ? (
                  <div className="p-4 text-gray-500 text-sm font-IRANYekanMedium">

                    {t('loading.mentions')}
                  </div>
                ) : (
                  Array.isArray(mentions) && mentions.length > 0 ? (
                    <div className="max-h-[60vh] overflow-y-auto space-y-3 pr-1">
                      {mentions.map((mn, idx) => (
                        // <div
                        //   key={idx}
                        //   className="border border-[#e5e7eb] rounded-xl p-3 hover:bg-gray-50 transition"
                        // >
                        //   <div className="flex items-start gap-3">
                        //     <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#0b94ca]/10 font-IRANYekanBold">
                        //       {idx + 1}
                        //     </div>
                        //     <div className="flex-1">
                        //       <h4 className="font-IRANYekanBold text-[#265069] mb-1">
                        //         {mn?.title || "بدون عنوان"}
                        //       </h4>
                        //       <p className="font-IRANYekanMedium text-gray-700 whitespace-pre-line leading-6">
                        //         {mn?.description || "—"}
                        //       </p>
                        //       <p>
                        //         {mn?.author_name}
                        //       </p>
                        //     </div>
                        //   </div>
                        // </div>
                        <MentionCardChatBot
                          id={mn.id}
                          key={mn}
                          imageSrc={mn.sourceType}

                          title={mn.sourceName}
                          follower={mn.follower}
                          influence={t('influence') + mn.authorScore}
                          date={mn.publishedAt?.split("T")[0]}
                          time={mn.publishedAt?.split("T")[1].substring(0, 5)}
                          emotion={mn.sentiment}
                          text={mn.sourceDescription}
                          comment={mn.commentsCount}
                          like={mn.likes}
                          share={mn.shares}

                          commentLink={mn.commentLink}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-gray-500 text-sm text-center">
                      {t('modals.empty')}
                    </div>
                  )
                )}

                {/* دکمه‌ها */}
                <div className="flex justify-center space-x-4 mt-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="bg-red text-white px-4 py-2 rounded-md font-IRANYekanBold mx-2"
                  >
                    {t('modal.close')}
                  </button>
                </div>
              </div>
            </MainModal>

          )
        }

        <Link to={'/dashboard/mentions'} className="flex items-center justify-end font-IRANYekanBold mb-2 text-[#265069]">
          {t('nav.back')}
          {isFA ? <FaChevronLeft /> : <FaChevronRight />}
        </Link>
      </div>
      <div className="w-[80%] mx-auto lg:w-full ">
        <div className="grid grid-cols-5 gap-2 w-full">


          {/* چت */}
          <div className="col-span-5">
            {/* {summary && (
    <div className=" mb-4">
      <div className="border rounded-xl p-4 bg-[#FFFBEB] border-[#FDE68A] shadow-sm w-full">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[14px] font-IRANYekanBold text-[#8A6D3B]">خلاصه</span>
        </div>
        <p className="font-IRANYekanMedium text-gray-800 whitespace-pre-line text-[14px]">
          {summary}
        </p>
      </div>
    </div>
  )} */}

            <div className="bg-white rounded-3xl shadow-lg p-8 w-full mx-auto min-h-[500px]" id="chatBack">
              {summary && (
                <div className="mb-3 px-3 py-2 rounded-lg bg-[#F0F9FF] border border-[#BAE6FD] text-[#0C4A6E] flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    {/* آیکن سنجاق */}
                    <svg width="16" height="16" viewBox="0 0 24 24" className="shrink-0">
                      <path d="M14 2l8 8-2 2-2-2-4 4 2 2-2 2-4-4-6 6-2-2 6-6-4-4 2-2 2 2 4-4-2-2 2-2z" fill="currentColor" />
                    </svg>
                    <span className={`${isFA ? "font-IRANYekanBold" : "font-TimesNewRoman"} shrink-0`}>{t('summary.pinTitle')}</span>
                    <span className="mx-2 opacity-60">|</span>
                    <span className={`truncate max-w-[60ch] ${isFA?"font-IRANYekanMedium":"font-TimesNewRoman"} `} >{truncate(summary)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => summaryBubbleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                      className={`text-xs underline ${isFA ? "font-IRANYekanBold" : "font-TimesNewRoman"}`}
                    >
                      {t('summary.goToMessage')}
                    </button>

                  </div>
                </div>
              )}
              <div ref={listRef} className="w-full flex-1 overflow-y-auto p-4 space-y-3 h-[450px] min-h-[450px]">
                {summary && (
                  <div ref={summaryBubbleRef} className="bg-[#FFFBEB] border border-[#FDE68A] text-[#8A6D3B] px-4 py-3 rounded-xl max-w-[75%]">
                    <span className={`block text-[12px]  ${isFA ? "font-IRANYekanBold" : "font-TimesNewRoman"} mb-1`}> {t('summary.label')}</span>
                    <p className={`${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} whitespace-pre-line leading-7 text-[13px]`}>
                      {summary}
                    </p>
                  </div>
                )}

                {/* {analysis && (
                  <div className="mb-3 px-3 py-2 rounded-lg bg-[#F0F9FF] border border-[#BAE6FD] text-[#0C4A6E] flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" className="shrink-0">
                        <path d="M14 2l8 8-2 2-2-2-4 4 2 2-2 2-4-4-6 6-2-2 6-6-4-4 2-2 2 2 4-4-2-2 2-2z" fill="currentColor" />
                      </svg>
                      <span className="font-IRANYekanBold shrink-0">{t('summary.pinTitle')}</span>
                      <span className="mx-2 opacity-60">|</span>
                      <span className="truncate max-w-[60ch] font-IRANYekanMedium">{truncate(analysis)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => analysisBubbleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                        className="text-xs underline font-IRANYekanBold"
                      >
                        {t('summary.goToMessage')}
                      </button>

                    </div>
                  </div>
                )}
                {analysis && (
                  <div ref={analysisBubbleRef} className="bg-[#FFFBEB] border border-[#FDE68A] text-[#8A6D3B] px-4 py-3 rounded-xl max-w-[75%]">
                    <span className="block text-[12px] font-IRANYekanBold mb-1"> {t('summary.label')}</span>
                    <p className="font-IRANYekanMedium whitespace-pre-line leading-7 text-[13px]">
                      {analysis}
                    </p>
                  </div>
                )} */}

                {messagesLoading ? (
                  <div className={`text-gray-500 text-sm ${isFA ? "font-IRANYekanExtra" : "font-TimesNewRoman"}`}>{t('loading.messages')}</div>
                ) : (
                  messages?.map((msg, index) => (<>
                    <div key={index} className={`flex ${msg.sender === "user" ? "justify-start" : "justify-end"}`}>
                      <p>{ }</p>
                      {msg.type === "summary" ? (
                        <div className="bg-cg text-gray-700 text-sm p-3 rounded-xl space-y-4 max-w-[75%]">

                          <div className={`text-sm text-gray-700 whitespace-pre-line ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{msg.text}</div>


                        </div>
                      ) : msg.type === "recommendations" ? (
                        <div className="bg-cg text-gray-700 text-sm p-3 rounded-xl space-y-4 max-w-[75%]">
                          <div style={{ marginBottom: "1.5rem" }}>
                            <h2 className="font-bold text-[#265069]">{msg?.text?.city}</h2>
                            <p className={`whitespace-pre-line ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}`}>{msg?.text?.description}</p>
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`max-w-[75%] px-4 py-2 text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} ${msg.sender === "user"
                            ? "bg-cb text-blue-800 rounded-tr-xl rounded-tl-xl rounded-br-xl rounded-bl-sm"
                            : "bg-cg text-gray-700 rounded-tl-xl rounded-bl-xl rounded-tr-xl rounded-br-sm"
                            }`}
                        >
                          {
                            msg.text
                          }

                        </div>
                      )}

                    </div>
                    {index === messages.length - 1 && sending ? (
                      <div className="w-full flex justify-end">
                        <div
                          className={`max-w-[75%] px-4 py-2 text-sm ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"}  bg-cg text-gray-700 rounded-tl-xl rounded-bl-xl rounded-tr-xl rounded-br-sm
                            `}
                        >
                          <div className="bg-none">
                            <BeatLoader
                              color={'#2E3F59'}
                              loading={sending}
                              size={8}
                              aria-label="Loading Spinner"
                              data-testid="loader"
                            />
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </>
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
                  placeholder={t('chat.inputPlaceholder')}
                  className={`${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} flex-1 border border-[#0b94ca] rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b94ca]`}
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


    </div>
  );
};

export default ChatbotMentions;
