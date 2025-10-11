import { EmotionIcon } from "../../../assets/icon";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CompareEmotions = () => {

  const data = [
    {
      name: '29 آذر',
      مثبت: 60,
      منفی: 280,
      خنثی: 40,
      amt: 2400,
    },
    {
      name: '30 آذر',
      مثبت: 70,
      منفی: 20,
      خنثی: 50,
      amt: 2210,
    },
    {
      name: '1 دی',
      مثبت: 236,
      منفی: 127,
      خنثی: 67,
      amt: 2290,
    },
    {
      name: '2 دی',
      مثبت: 160,
      منفی: 20,
      خنثی: 100,
      amt: 2000,
    },
    {
      name: '3 دی',
      مثبت: 20,
      منفی: 70,
      خنثی: 30,
    },
    {
      name: '4 دی',
      مثبت: 126,
      منفی: 70,
      خنثی: 50,
      amt: 2500,
    },
    {
      name: '5 دی',
      مثبت: 290,
      منفی: 120,
      خنثی: 80,
      amt: 2100,
    },
  ];

    return (
        <>
        <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px] flex-wrap">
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
