import React, { useState } from "react";
import SendIcon from "../../assets/icon/chatbot/SendIcon";
import Left from "../../assets/icon/chatbot/Left";
import { Link } from "react-router-dom";
import { axiosReq } from "../../commons/axiosReq"
import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

const ChatbotMentions = () => {
  const location = useLocation();
  const recommendations = location?.state?.recommendations || "";
  const listRef = useRef(null);
  const endRef  = useRef(null);

  const [loading, setLoading] = useState(true); // NEW: وضعیت لودینگ صفحه

  const [messages, setMessages] = useState([
    {
      text: "سلام! من اینجا هستم تا خلاصه‌ای از پیام‌های جمع‌آوری شده را به شما نمایش دهم.اگر سوالی دارید از من بپرسید!. 😊",
      sender: "bot"
    }
  ]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { text: input, sender: "user" }
    ];
    setMessages(newMessages);
    setInput("");

    try {
      const response = await axiosReq("chat_assist", "post", {
        prompt: input
      });

      const data = response?.data;
      if (Array.isArray(data?.recommendations)) {
        data?.map((item) => {
          setMessages((prev) => [
            ...prev,
            {
              sender: "bot",
              text: {
                city: item.city,
                description: item.description
              },
              type: "recommendations"
            }
          ]);
        });
      } else {
        setMessages((prev) => [
          ...prev,
          {
            text: data?.answer || "پاسخی دریافت نشد.",
            sender: "bot"
          }
        ]);
      }
    } catch (err) {
      console.error("خطا در ارتباط با API:", err);
      setMessages((prev) => [
        ...prev,
        {
          text: "خطایی در ارتباط با سرور پیش آمد.",
          sender: "bot"
        }
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  // NEW: لودینگ اولیه‌ی صفحه (شبیه همان Mentions)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500); // هر مدت دلخواه
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (Array.isArray(recommendations) && recommendations.length > 0) {
      recommendations?.map((item) => {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: {
              city: item.city,
              description: item.description
            },
            type: "recommendations"
          }
        ]);
      });
    }
  }, []);

  useEffect(() => {
    // اسکرول نرم به آخر
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  // اختیاری: بارِ اول بدون انیمیشن بره پایین
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "auto", block: "end" });
  }, []);

  // NEW: رندر لودینگ قبل از آماده شدن صفحه
  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-IRANYekanExtra text-secondColor mb-2">
            ⏳ در حال استخراج اطلاعات، لطفاً صبور باشید...
          </p>
          <p className="text-sm text-gray-500 font-IRANYekanBold">
            پس از آماده شدن اطلاعات به شما اطلاع می‌دهیم.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen h-full flex flex-col lg:h-full items-start bg-gray-100 px-4 py-6">
      <div className="w-[80%] mx-auto lg:w-full">
        <div>
          <div className="bg-white rounded-3xl shadow-lg p-8 w-full mx-auto min-h-[500px]" id="chatBack">
            <div ref={listRef} className="w-full flex-1 overflow-y-auto p-4 space-y-3 h-[450px] min-h-[450px]">
              {messages?.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.type === "recommendations" ? (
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
              ))}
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
                className="bg-[#0b94ca] p-2 rounded-full text-white hover:bg-[#087cad]"
              >
                <SendIcon className="w-5 h-5" />
              </button>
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
