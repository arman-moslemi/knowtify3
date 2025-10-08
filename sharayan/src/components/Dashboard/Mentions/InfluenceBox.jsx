import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
const InfluenceBox = ({ filters, setFilters }) => {
  const { t, i18n } = useTranslation("mention");
  const isFA = (i18n.language || "fa").startsWith("fa");
  const dir = isFA ? "rtl" : "ltr";
  const [range, setRange] = useState([0, 100]); // مقدار اولیه برای بازه

  const min = 0;
  const max = 100;
  const step = 10;
  const toggleSource = (key) => {
    console.log(88)
    console.log(key)
    setRange(key);
    setFilters((prev) => {
      return { ...prev, author_score_min: key[0], author_score_max: key[1] }
    });
  };
  // تولید اعداد استپ‌ها
  const steps = Array.from({ length: (max - min) / step + 1 }, (_, i) => min + i * step);

  return (
    <div className="w-full xs:w-[250px] b1115:pt-[14px] b1115:pl-0 max-w-lg mx-auto b1115:mx-2 b md:mb-3">
      <RangeSlider
        onInput={(newRange) => toggleSource(newRange)}
        min={min}
        max={max}
        step={step}
        value={range}
        className="range-slider"
      />
      <div className="relative w-full flex justify-between mt-1" style={{ direction: 'ltr' }}>
        {steps.map((number) => (
          <span key={number} className={`text-[10px] ${isFA ? "font-IRANYekanMedium" : "font-TimesNewRoman"} `}>
            {number}
          </span>
        ))}
      </div>
    </div>
  );
};

export default InfluenceBox;
