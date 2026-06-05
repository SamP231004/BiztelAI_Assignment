import { useState, useEffect } from 'react';
import { FileUpload } from './components/FileUpload';
import { DocumentReview } from './components/DocumentReview';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { Button } from './components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './components/ui/table';
import { Badge } from './components/ui/badge';

function App() {
  const [activeTab, setActiveTab] = useState<'upload' | 'review' | 'database' | 'dashboard'>('upload');
  const [documents, setDocuments] = useState<any[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);

  const fetchDocuments = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/documents`);
    const data = await res.json();
    setDocuments(data);
  };

  useEffect(() => {
    fetchDocuments();
  }, [activeTab]);

  // Filter only fully reviewed/approved records for the master database view
  const approvedRecords = documents.filter(doc => doc.status === 'REVIEWED');

  return (
    <div className="min-h-screen bg-slate-50/50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-slate-900">BiztelAI OpsPipeline</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant={activeTab === 'upload' ? 'default' : 'ghost'} onClick={() => { setActiveTab('upload'); setSelectedDoc(null); }}>
                Upload
              </Button>
              <Button variant={activeTab === 'review' ? 'default' : 'ghost'} onClick={() => { setActiveTab('review'); setSelectedDoc(null); }}>
                Review Queue <Badge variant="secondary" className="ml-2 bg-slate-200">{documents.filter(d => d.status !== 'REVIEWED').length}</Badge>
              </Button>
              <Button variant={activeTab === 'database' ? 'default' : 'ghost'} onClick={() => { setActiveTab('database'); setSelectedDoc(null); }}>
                Data Explorer
              </Button>
              <Button variant={activeTab === 'dashboard' ? 'default' : 'ghost'} onClick={() => { setActiveTab('dashboard'); setSelectedDoc(null); }}>
                Analytics
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'upload' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Upload Operational Records</h1>
            <p className="text-slate-500 mb-8">Digitize logbooks and extract multi-row structured data instantly.</p>
            <FileUpload onUploadComplete={() => setActiveTab('review')} />
          </div>
        )}

        {activeTab === 'review' && !selectedDoc && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Validation Queue</h1>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Filename / Row</TableHead>
                    <TableHead>Date Added</TableHead>
                    <TableHead>Shift</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium">{doc.filename}</TableCell>
                      <TableCell>{new Date(doc.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>{doc.shift || '-'}</TableCell>
                      <TableCell>
                        <Badge variant={doc.status === 'REVIEWED' ? 'default' : doc.status === 'EXCEPTION' ? 'destructive' : 'secondary'}>
                          {doc.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" onClick={() => setSelectedDoc(doc)}>
                          {doc.status === 'REVIEWED' ? 'View Record' : 'Review'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {activeTab === 'review' && selectedDoc && (
          <div>
            <Button variant="ghost" className="mb-4 pl-0" onClick={() => setSelectedDoc(null)}>
              ← Back to Queue
            </Button>
            <DocumentReview doc={selectedDoc} onSaveComplete={() => { setSelectedDoc(null); fetchDocuments(); }} />
          </div>
        )}

        {activeTab === 'database' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Master Data Explorer</h1>
            <p className="text-slate-500 mb-6">View all validated and approved operational records.</p>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Shift</TableHead>
                    <TableHead>Emp No</TableHead>
                    <TableHead>Opn Code</TableHead>
                    <TableHead>Machine No</TableHead>
                    <TableHead>Work Order</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Time (hrs)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvedRecords.length === 0 ? (
                    <TableRow><TableCell colSpan={8} className="text-center py-10 text-slate-500">No records have been approved yet.</TableCell></TableRow>
                  ) : (
                    approvedRecords.map((doc) => {
                      const data = doc.extractedData;
                      return (
                        <TableRow key={doc.id}>
                          <TableCell>{data.date?.value || '-'}</TableCell>
                          <TableCell className="font-medium">{data.shift?.value || '-'}</TableCell>
                          <TableCell>{data.employeeNumber?.value || '-'}</TableCell>
                          <TableCell>{data.operationCode?.value || '-'}</TableCell>
                          <TableCell>{data.machineNumber?.value || '-'}</TableCell>
                          <TableCell>{data.workOrderNumber?.value || '-'}</TableCell>
                          <TableCell className="font-bold">{data.quantityProduced?.value || '-'}</TableCell>
                          <TableCell>{data.timeTaken?.value || '-'}</TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Operational Insights</h1>
            <AnalyticsDashboard />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;