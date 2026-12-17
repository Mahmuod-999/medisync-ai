import { useRef, useState } from 'react';
import { FileText, History, Trash2, UploadCloud } from 'lucide-react';
import { currentPatient } from '../../data/demoData';
import { addDocument, removeDocument, useStore } from '../../data/store';
import { Badge, DemoBanner, EmptyState, PageHeader } from '../../components/ui';

export function MedicalRecords() {
  const { documents } = useStore();
  const fileInput = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState('');

  const myDocs = documents.filter((d) => d.patientId === currentPatient.id);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file.size > 10 * 1024 * 1024) {
      setNotice('File is too large for the demo (max 10 MB).');
      return;
    }
    addDocument({
      patientId: currentPatient.id,
      name: file.name,
      type: file.type ? file.type.split('/')[1].toUpperCase() : 'File',
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
    });
    setNotice('');
  };

  return (
    <>
      <PageHeader
        title="Medical Records"
        subtitle="Upload and manage your documents. Files are not stored anywhere — this is a simulation."
      />

      <div className="max-w-3xl space-y-6">
        <DemoBanner label="Uploads are simulated in memory. Nothing is sent to a server and files disappear on reload." />

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => fileInput.current?.click()}
          className={`card border-dashed cursor-pointer p-10 text-center transition-colors ${
            dragging ? 'border-primary-400 bg-primary-50' : 'hover:border-primary-300'
          }`}
        >
          <input
            ref={fileInput}
            type="file"
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <UploadCloud className="h-10 w-10 text-primary-500 mx-auto mb-3" />
          <p className="font-semibold text-slate-800">Drag a file here or click to browse</p>
          <p className="text-sm text-slate-500 mt-1">
            PDF, JPG, PNG, or DOC — the file name is captured for the demo only
          </p>
        </div>

        {notice && (
          <p className="text-sm text-error-dark bg-error-light rounded-lg px-3 py-2">{notice}</p>
        )}

        <div className="card">
          <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
            <History className="h-4 w-4 text-slate-400" />
            <h2 className="font-bold text-slate-900">My documents</h2>
          </div>
          {myDocs.length === 0 ? (
            <EmptyState
              icon={<FileText className="h-5 w-5" />}
              title="No documents yet"
              hint="Upload a file above to see it appear here."
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {myDocs.map((d) => (
                <li key={d.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">{d.name}</p>
                    <p className="text-xs text-slate-500">
                      {d.type} · {d.size} · Uploaded {d.uploadedAt}
                    </p>
                  </div>
                  <Badge
                    tone={
                      d.status === 'Processed'
                        ? 'success'
                        : d.status === 'Flagged'
                          ? 'error'
                          : 'warning'
                    }
                  >
                    {d.status === 'Processing' ? 'Processing...' : d.status}
                  </Badge>
                  <button
                    onClick={() => removeDocument(d.id)}
                    className="h-8 w-8 rounded-lg hover:bg-red-50 text-slate-400 hover:text-error flex items-center justify-center transition-colors"
                    aria-label={`Delete ${d.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
