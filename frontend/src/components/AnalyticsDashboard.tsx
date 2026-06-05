import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { CheckCircle, AlertTriangle, FileText, Clock } from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const [documents, setDocuments] = useState<any[]>([]);

  useEffect(() => {
    // Fetch all documents to allow rich slicing by Shift and Machine
    fetch(`${import.meta.env.VITE_API_URL}/documents`)
      .then(res => res.json())
      .then(setDocuments);
  }, []);

  // 1. Calculate accurate top-level metrics
  const total = documents.length;
  const reviewed = documents.filter(d => d.status === 'REVIEWED').length;
  const exceptions = documents.filter(d => d.status === 'EXCEPTION').length;
  const pending = documents.filter(d => d.status === 'PENDING_REVIEW').length;

  // 2. Calculate Shift-wise Production (Only counting valid, reviewed records)
  const shiftDataMap: Record<string, number> = {};
  documents.forEach(doc => {
    if (doc.status === 'REVIEWED' && doc.shift && doc.quantityProduced) {
      const shiftName = `Shift ${doc.shift}`;
      shiftDataMap[shiftName] = (shiftDataMap[shiftName] || 0) + Number(doc.quantityProduced);
    }
  });

  // Convert to array and sort alphabetically
  const shiftChartData = Object.keys(shiftDataMap)
    .map(key => ({ name: key, Quantity: shiftDataMap[key] }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-6 mt-6">
      {/* Top Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Processed</CardTitle>
            <FileText className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold text-slate-900">{total}</div></CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold text-slate-900">{pending}</div></CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Pending Exceptions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold text-slate-900">{exceptions}</div></CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Successfully Reviewed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold text-slate-900">{reviewed}</div></CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <Card className="pt-6">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Quantity Produced by Shift</CardTitle>
        </CardHeader>
        <CardContent className="h-[350px]">
          {shiftChartData.length === 0 ? (
            <div className="flex items-center justify-center h-full text-slate-500 text-sm">
              Approve records in the Review Queue to see shift data.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={shiftChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                  dy={10} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '14px' }}
                />
                <Bar 
                  dataKey="Quantity" 
                  fill="#0f172a" 
                  radius={[4, 4, 0, 0]} 
                  maxBarSize={60} 
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
};