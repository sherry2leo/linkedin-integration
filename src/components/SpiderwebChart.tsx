import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { JobScores } from '../types';

interface SpiderwebChartProps {
  scores: JobScores;
}

export default function SpiderwebChart({ scores }: SpiderwebChartProps) {
  const data = [
    { subject: 'Vertical Depth', value: scores.verticalDepth, full: 100 },
    { subject: 'Horiz Breadth', value: scores.horizontalBreadth, full: 100 },
    { subject: 'Fin Complexity', value: scores.financialComplexity, full: 100 },
    { subject: 'Company Growth', value: scores.companyGrowth, full: 100 },
    { subject: 'Career Compnd', value: scores.careerCompounding, full: 100 },
  ];

  return (
    <div className="w-full h-80 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#64748b" strokeOpacity={0.1} />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#64748b', fontSize: 9, fontWeight: 700, fontFamily: 'Inter' }}
          />
          <Radar
            name="Scorecard"
            dataKey="value"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
