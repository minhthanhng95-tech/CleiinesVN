
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

interface AnalysisChartProps {
  data: number[];
  title: string;
}

export const AnalysisChart: React.FC<AnalysisChartProps> = ({ data, title }) => {
  const chartData = data.map((val, idx) => ({ name: idx + 1, value: val }));

  return (
    <div className="bg-[#111] border border-[#222] p-4 rounded-lg shadow-xl mb-4">
      <h3 className="text-xs font-bold text-gray-500 mb-4 uppercase tracking-widest">{title}</h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="name" stroke="#444" fontSize={10} />
            <YAxis stroke="#444" fontSize={10} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff' }}
              itemStyle={{ color: '#3b82f6' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorValue)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
