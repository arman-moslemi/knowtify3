import { Telegram, Instagram, YoutubeIcon, Twitter, WebIcon } from "../../../assets/icon";
import telegramPng from "../../../assets/icon/dashboard/social/telegram.png";
import instagramPng from "../../../assets/icon/dashboard/social/instagram.png";
import WebPng from "../../../assets/icon/dashboard/social/web.png";
import Reddit from "../../../assets/icon/dashboard/social/reddit.png";

const SourceBox = ({ filters, setFilters }) => {
  const selected = filters?.sources ?? [];

  const toggleSource = (key) => {
    setFilters((prev) => {
      const cur = prev.sources ?? [];
      const next = cur.includes(key)
        ? cur.filter((s) => s !== key)
        : [...cur, key];
      return { ...prev, sources: next };
    });
  };

  return (
    <div className="b1115:flex b1115:justify-start b1115:items-center b1115:mr-4 b1115:ml-0 md:flex-wrap">
      <div className="grid grid-cols-3 xs:grid-cols-1 gap-3 mb-6 b1115:mb-1 b1115:ml-3 ">
        {/* Telegram */}
        <div className="col-span-1 flex items-center">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="source-telegram"
              className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
              checked={selected.includes("telegram")}
              onChange={() => toggleSource("telegram")}
            />
            <label htmlFor="source-telegram" className="flex items-center cursor-pointer">
              <img className="w-8 h-8" src={telegramPng} alt="telegram" />
              <span className="text-midGray mr-2 font-IRANYekanNormal text-sm"></span>
            </label>
          </div>
        </div>

        {/* Instagram */}
        <div className="col-span-1 flex items-center">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="source-instagram"
              className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
              checked={selected.includes("instagram")}
              onChange={() => toggleSource("instagram")}
            />
            <label htmlFor="source-instagram" className="flex items-center cursor-pointer">
              <img className="w-8 h-8" src={instagramPng} alt="instagram" />
              <span className="text-midGray mr-2 font-IRANYekanNormal text-sm"></span>
            </label>
          </div>
        </div>

        {/* Twitter/X */}
        <div className="col-span-1 flex items-center">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="source-twitter"
              className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"
              checked={selected.includes("twitter")}
              onChange={() => toggleSource("twitter")}
            />
            <label htmlFor="source-twitter" className="flex items-center cursor-pointer">
              <Twitter />
              <span className="text-midGray mr-2 font-IRANYekanNormal text-sm"></span>
            </label>
          </div>
        </div>
<<<<<<< HEAD
      </div >

=======
        {/* reddit */}
        <div className="col-span-1 flex items-center">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="source-twitter"
              className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"
              checked={selected.includes("reddit")}
              onChange={() => toggleSource("reddit")}
            />
            <label htmlFor="source-instagram" className="flex items-center cursor-pointer">
              <img className="w-8 h-8" src={Reddit} alt="instagram" />
              <span className="text-midGray mr-2 font-IRANYekanNormal text-sm"></span>
            </label>
          </div>
        </div>

        {/* website */}
        <div className="col-span-1 flex items-center">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="source-twitter"
              className="ml-2 h-5 w-5 text-black border-[#c1c1c1] rounded focus:ring-2 focus:ring-blue-500"
              checked={selected.includes("website")}
              onChange={() => toggleSource("website")}
            />
            <label htmlFor="source-instagram" className="flex items-center cursor-pointer">
              <img className="w-8 h-8" src={WebPng} alt="instagram" />
              <span className="text-midGray mr-2 font-IRANYekanNormal text-sm"></span>
            </label>
          </div>
        </div>
      </div>

>>>>>>> 5cf1e9c0e5fea18e7570afb73a783527a98f0d26
  {/* اگر بعداً خواستی وب/یوتیوب رو هم فعال کنی، فقط کلیدهای جدید اضافه کن */ }
{/* 
      <div className="grid grid-cols-2 gap-3 mt-4 b1115:mt-0 b1115:mb-1">
        <div className="col-span-1 flex items-center">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="source-web"
              className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
              checked={selected.includes("web")}
              onChange={() => toggleSource("web")}
            />
            <label htmlFor="source-web" className="flex items-center cursor-pointer">
              <img className="w-8 h-8" src={webPng} alt="web" />
            </label>
          </div>
        </div>
        <div className="col-span-1 flex items-center">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="source-youtube"
              className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
              checked={selected.includes("youtube")}
              onChange={() => toggleSource("youtube")}
            />
            <label htmlFor="source-youtube" className="flex items-center cursor-pointer">
              <YoutubeIcon />
            </label>
          </div>
        </div>
      </div>
      */}
    </div >
  );
};

export default SourceBox;
