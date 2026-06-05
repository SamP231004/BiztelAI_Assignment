import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface FieldProps {
    label: string;
    fieldKey: string;
    data: { value: any; confidence: number; error: string | null };
    onChange: (key: string, value: any) => void;
}

const FieldRow: React.FC<FieldProps> = ({ label, fieldKey, data, onChange }) => {
    const isLowConfidence = data.confidence < 70;
    const hasError = data.error !== null;

    return (
        <div className={`p-3 rounded-lg border mb-3 ${hasError ? 'bg-red-50 border-red-300' : isLowConfidence ? 'bg-yellow-50 border-yellow-300' : 'border-slate-200 bg-white'}`}>
            <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">{label}</label>
                <Badge variant={isLowConfidence || hasError ? "destructive" : "default"} className={!isLowConfidence && !hasError ? "bg-green-500" : ""}>
                    {data.confidence}% Match
                </Badge>
            </div>
            <Input
                type="text"
                value={data.value || ''}
                onChange={(e) => onChange(fieldKey, e.target.value)}
                className="bg-white"
            />
            {data.error && <p className="text-xs text-red-600 mt-1.5 font-medium">⚠️ {data.error}</p>}
        </div>
    );
};

export const DocumentReview: React.FC<{ doc: any; onSaveComplete: () => void }> = ({ doc, onSaveComplete }) => {
    const [formData, setFormData] = useState(doc.extractedData);
    const [isSaving, setIsSaving] = useState(false);

    const handleFieldChange = (key: string, newValue: any) => {
        setFormData({
            ...formData,
            [key]: { ...formData[key], value: newValue, error: null, confidence: 100 }
        });
    };

    const handleSave = async () => {
        setIsSaving(true);
        await fetch(`${import.meta.env.VITE_API_URL}/documents/${doc.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ updatedData: formData })
        });
        setIsSaving(false);
        onSaveComplete();
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <Card className="p-4 flex flex-col items-center justify-center min-h-[600px] bg-slate-50">
                {doc.fileUrl.startsWith('data:application/pdf') ? (
                    <iframe src={doc.fileUrl} className="w-full h-full rounded border border-slate-300 shadow-sm min-h-[600px]" title="Document Preview" />
                ) : (
                    <img src={doc.fileUrl} alt="Document Record Source" className="w-full h-auto object-contain rounded shadow-sm" />
                )}
            </Card>

            <Card className="p-6 flex flex-col justify-between max-h-[600px] lg:max-h-[700px]">
                <div>
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
                        <h2 className="text-xl font-bold text-slate-900 truncate pr-4">{doc.filename}</h2>
                        <Badge variant={doc.status === 'EXCEPTION' ? 'destructive' : 'secondary'}>
                            {doc.status.replace('_', ' ')}
                        </Badge>
                    </div>

                    <div className="overflow-y-auto max-h-[400px] lg:max-h-[500px] pr-2">
                        <FieldRow label="Date" fieldKey="date" data={formData.date} onChange={handleFieldChange} />
                        <FieldRow label="Shift" fieldKey="shift" data={formData.shift} onChange={handleFieldChange} />
                        <FieldRow label="Employee Number" fieldKey="employeeNumber" data={formData.employeeNumber} onChange={handleFieldChange} />
                        <FieldRow label="Operation Code" fieldKey="operationCode" data={formData.operationCode} onChange={handleFieldChange} />
                        <FieldRow label="Machine Number" fieldKey="machineNumber" data={formData.machineNumber} onChange={handleFieldChange} />
                        <FieldRow label="Work Order Number" fieldKey="workOrderNumber" data={formData.workOrderNumber} onChange={handleFieldChange} />
                        <FieldRow label="Quantity Produced" fieldKey="quantityProduced" data={formData.quantityProduced} onChange={handleFieldChange} />
                        <FieldRow label="Time Taken" fieldKey="timeTaken" data={formData.timeTaken} onChange={handleFieldChange} />
                    </div>
                </div>

                <Button onClick={handleSave} disabled={isSaving} className="w-full mt-6 py-6 text-md font-semibold">
                    {isSaving ? 'Saving Record...' : 'Approve & Commit Operational Record'}
                </Button>
            </Card>
        </div>
    );
};