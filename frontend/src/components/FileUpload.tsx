import React, { useState } from 'react';
import { UploadCloud, Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const FileUpload: React.FC<{ onUploadComplete: () => void }> = ({ onUploadComplete }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    const handleFile = async (file: File) => {
        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            await fetch(`${import.meta.env.VITE_API_URL}/upload`, {
                method: 'POST',
                body: formData,
            });
            onUploadComplete();
        } catch (error) {
            console.error('Upload failed', error);
            alert('Failed to process document');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <Card className="max-w-2xl mx-auto mt-10">
            <CardContent className="pt-6">
                <div
                    className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400'
                        }`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                            handleFile(e.dataTransfer.files[0]);
                        }
                    }}
                    onClick={() => document.getElementById('file-upload')?.click()}
                >
                    <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        accept=".pdf,image/png,image/jpeg"
                        onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                    />
                    {isUploading ? (
                        <div className="flex flex-col items-center text-slate-500">
                            <Loader2 className="h-10 w-10 animate-spin mb-4 text-blue-500" />
                            <p className="text-sm font-medium">AI is extracting operational data...</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center text-slate-500">
                            <UploadCloud className="h-10 w-10 mb-4 text-slate-400" />
                            <p className="text-base font-medium mb-1">Click or drag a document to upload</p>
                            <p className="text-xs">Supports PDF, PNG, JPG</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};