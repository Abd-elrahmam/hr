import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { FiUpload, FiDownload, FiTrash2, FiFile, FiFolder } from "react-icons/fi";
import useFetch from "../hooks/useFetch";
import documentService from "../services/documentService";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";
import { formatDate, formatFileSize } from "../utils/formatters";

const DOCUMENT_TYPES = ["National ID", "Resume", "Certificate", "Other"];
const PREVIEWABLE = ["image/jpeg", "image/png", "image/jpg", "application/pdf"];

const DocumentsPage = () => {
  const { data: documents, loading, error, refetch, setData } = useFetch(
    documentService.getMyDocuments,
    []
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [docType, setDocType] = useState("Resume");
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please choose a file first");
      return;
    }
    setUploading(true);
    try {
      const doc = await documentService.upload(file, docType, setProgress);
      setData((prev) => [doc, ...(prev || [])]);
      toast.success("Document uploaded");
      setModalOpen(false);
      setFile(null);
      setProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  };

  {/* deleted document  */}
  const handleDelete = async (id) => {
    try {
      await documentService.remove(id);
      setData((prev) => prev.filter((d) => d._id !== id));
      toast.success("Document deleted");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents"
        
        actions={
          <button className="btn-primary" onClick={() => setModalOpen(true)}>
            <FiUpload size={16} /> Upload Document
          </button>
        }
      />

      <div className="card">
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : documents?.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <div key={doc._id} className="flex items-start gap-3 rounded-xl border border-ink-200 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <FiFile size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink-900">{doc.originalName}</p>
                  <p className="text-xs text-ink-500">
                    {doc.documentType} · {formatFileSize(doc.size)}
                  </p>
                  <p className="text-xs text-ink-500">{formatDate(doc.createdAt)}</p>
                  <div className="mt-2 flex gap-3">
                    
                    <a
                      href={documentService.getDownloadUrl(doc._id)}
                      target={PREVIEWABLE.includes(doc.mimeType) ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-1 text-xs font-semibold text-primary-600 hover:underline"
                    >
                      <FiDownload size={12} /> {PREVIEWABLE.includes(doc.mimeType) ? "Preview" : "Download"}
                    </a>

                    {/* deleted document  */}
                    <button
                      onClick={() => handleDelete(doc._id)}
                      className="flex items-center gap-1 text-xs font-semibold text-danger hover:underline"
                    >
                      <FiTrash2 size={12} /> Delete
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FiFolder}
            title="No documents uploaded"
            description="Upload your National ID, resume, or certificates."
            action={
              <button className="btn-primary" onClick={() => setModalOpen(true)}>
                <FiUpload size={16} /> Upload Document
              </button>
            }
          />
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Upload Document"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button form="upload-form" type="submit" disabled={uploading} className="btn-primary">
              {uploading ? `Uploading ${progress}%` : "Upload"}
            </button>
          </>
        }
      >
        <form id="upload-form" onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="label">Document Type</label>
            <select className="input" value={docType} onChange={(e) => setDocType(e.target.value)}>
              {DOCUMENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">File</label>
            <input
              ref={fileInputRef}
              type="file"
              className="input"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <p className="mt-1 text-xs text-ink-500">PDF, JPG, PNG, DOC, DOCX up to 10MB</p>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DocumentsPage;
