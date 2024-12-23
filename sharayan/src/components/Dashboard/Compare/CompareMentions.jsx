import { MentionsIcon } from "../../../assets/icon";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CompareMentions = () => {
   
    const data = [
        {
          name: '5 مهر',
          منشن: 150,
         
          amt: 2400,
        },
        {
          name: '10 مهر',
          منشن: 2300,
         
          amt: 2210,
        },
        {
          name: '15 مهر',
          منشن: 496,
         
          amt: 2290,
        },
        {
          name: '20 مهر',
          منشن: 9863,
         
          amt: 2000,
        },
        {
          name: '25 مهر',
          منشن: 200,
         
        },
        {
          name: '30 مهر',
          منشن: 4596,
         
          amt: 2500,
        },
        {
          name: '5 آبان',
          منشن: 100,
         
          amt: 2100,
        },
      ];

    return (
        <>
        <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px]">
            <div className="flex items-center">
                <MentionsIcon fill="#c1c1c1" width="22px" height="22px"/>
                <span className="font-IRANYekanExtra text-[15px] text-secondColor mr-2">
                    منشن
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
              <Line type="monotone" dataKey="منشن" stroke="#ffc727" activeDot={{ r: 8 }} />
             
            </LineChart>
          </ResponsiveContainer>
        </div>
        </>
    );
};

export default CompareMentions;
