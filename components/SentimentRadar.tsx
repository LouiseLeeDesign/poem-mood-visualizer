import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { EmotionMetric } from '../types';

interface SentimentRadarProps {
  emotions: EmotionMetric[];
  color: string;
}

export const SentimentRadar: React.FC<SentimentRadarProps> = ({ emotions, color }) => {
  return (
    <div className="w-full h-64 md:h-full min-h-[250px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={emotions}>
          <PolarGrid stroke="#e5e5e5" />
          <PolarAngleAxis 
            dataKey="name" 
            tick={{ fill: '#57534e', fontSize: 12, fontFamily: 'Noto Serif SC' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Intensity"
            dataKey="score"
            stroke={color}
            strokeWidth={2}
            fill={color}
            fillOpacity={0.4}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255,255,255,0.9)', 
              borderRadius: '8px', 
              border: 'none', 
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
            }}
            itemStyle={{ color: '#444' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};