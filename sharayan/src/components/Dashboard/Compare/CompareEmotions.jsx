import { EmotionIcon } from "../../../assets/icon";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CompareEmotions = () => {

    const data = [
        {
          name: '5 مهر',
          مثبت: 150,
          منفی: 450,
          خنثی: 360,
          amt: 2400,
        },
        {
          name: '10 مهر',
          مثبت: 2300,
          منفی: 3690,
          خنثی: 4869,
          amt: 2210,
        },
        {
          name: '15 مهر',
          مثبت: 496,
          منفی: 367,
          خنثی: 1563,
          amt: 2290,
        },
        {
          name: '20 مهر',
          مثبت: 9863,
          منفی: 2546,
          خنثی: 200,
          amt: 2000,
        },
        {
          name: '25 مهر',
          مثبت: 200,
          منفی: 2400,
          خنثی: 1500,
        },
        {
          name: '30 مهر',
          مثبت: 4596,
          منفی: 2500,
          خنثی: 1500,
          amt: 2500,
        },
        {
          name: '5 آبان',
          مثبت: 100,
          منفی: 250,
          خنثی: 360,
          amt: 2100,
        },
      ];

    return (
        <>
        <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
            <div className="flex items-center">
                <EmotionIcon fill="#c1c1c1"/>
                <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                    احساسات
                </span>
            </div>
            
        </div>
        <div className="p-[10px] my-[30px]" style={{ width: "100%", height: "300px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickMargin={40} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="مثبت" stroke="#11b36d" activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="منفی" stroke="#f42332" />
              <Line type="monotone" dataKey="خنثی" stroke="#c1c1c1" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        </>
    );
};

export default CompareEmotions;
