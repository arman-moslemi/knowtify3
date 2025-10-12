import { MentionsIcon } from "../../../assets/icon";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CompareMentions = () => {
   
  const data = [
    {
      name: '29 آذر',
      منشن: 380,
     
      amt: 100,
    },
    {
      name: '30 آذر',
      منشن: 140,
     
      amt: 100,
    },
    {
      name: '1 دی',
      منشن: 430,
     
      amt: 100,
    },
    {
      name: '2 دی',
      منشن: 280,
     
      amt: 100,
    },
    {
      name: '3 دی',
      منشن: 120,
     
    },
    {
      name: '4 دی',
      منشن: 246,
     
      amt: 100,
    },
    {
      name: '5 دی',
      منشن: 490,
     
      amt: 100,
    },
  ];

    return (
        <>
        <div className="flex justify-between items-center border-b border-dashed border-[#e6e6e6] p-[10px] flex-wrap">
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
