import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import { useState } from 'react';
const InfluenceBox = () => {
    const [range, setRange] = useState([0, 10]); // مقدار اولیه برای بازه
  
    const min = 0;
    const max = 10;
    const step = 1;
  
    // تولید اعداد استپ‌ها
    const steps = Array.from({ length: (max - min) / step + 1 }, (_, i) => min + i * step);
  
    return (
      <div className="w-full b1115:pt-[14px] b1115:pl-8 max-w-lg mx-auto md:mb-3">
        <RangeSlider
          onInput={(newRange) => setRange(newRange)}
          min={min}
          max={max}
          step={step}
          value={range}
          className="range-slider"
        />
        <div className="relative w-full flex justify-between mt-1" style={{ direction: 'ltr' }}>
          {steps.map((number) => (
            <span key={number} className="text-[10px] font-IRANYekanMedium">
              {number}
            </span>
          ))}
        </div>
      </div>
    );
  };
  
  export default InfluenceBox;
