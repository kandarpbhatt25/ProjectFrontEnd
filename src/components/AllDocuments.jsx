import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  DocumentTextIcon,
  BookOpenIcon,
  FolderOpenIcon,
  ChevronRightIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import {
  SectionHeader,
  EmptyState,
  Button,
  Card,
  Pill,
  Icon,
} from "./SharedUI";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

const AllDocuments = ({ documents: initialDocuments = [], onCreateDocument, navigate }) => {
  const [documents, setDocuments] = useState(initialDocuments);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    setDocuments(initialDocuments);
  }, [initialDocuments]);

  const handleDelete = async (docId) => {
    if (!window.confirm("Delete this document permanently?")) return;

    setDeletingId(docId);

    try {
      const token = localStorage.getItem("accessToken");
      await axios.delete(`${API_BASE_URL}/api/v1/documents/${docId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDocuments((docs) => docs.filter((doc) => doc._id !== docId));
    } catch {
      alert("Failed to delete document.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex-1 px-6 md:px-10 py-8 bg-gradient-to-b from-black to-zinc-950">

      <SectionHeader
        title="All Documents"
        description="Browse and manage your writing."
        actionButton={
          <Button onClick={onCreateDocument} icon={PlusIcon} primary>
            New Document
          </Button>
        }
      />

      {documents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

          {documents.map((doc) => (
            <Card
              key={doc._id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-all duration-200"
            >
              {/* Top Content */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-2 truncate">
                  {doc.title || "Untitled Document"}
                </h4>

                <p className="text-sm text-zinc-500 mb-4 line-clamp-2">
                  {doc.description || "No description provided."}
                </p>

                <div className="flex items-center text-xs text-zinc-400 gap-4">
                  <span className="flex items-center gap-1">
                    <Icon component={BookOpenIcon} className="w-4 h-4 text-zinc-500" />
                    {(doc.wordCount || 0).toLocaleString()} words
                  </span>

                  <span className="flex items-center gap-1">
                    <Icon component={FolderOpenIcon} className="w-4 h-4 text-zinc-500" />
                    {doc.project?.name || "No Project"}
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-zinc-800">
                <Pill
                  text={doc.status || "Draft"}
                  className="bg-zinc-800 text-zinc-300 border-zinc-700"
                />

                <div className="flex items-center gap-2">
                  <Button
                    small
                    primary={false}
                    icon={ChevronRightIcon}
                    className="!px-3"
                    onClick={() => doc._id && navigate(`/documents/${doc._id}/edit`)}
                  >
                    Open
                  </Button>

                  <Button
                    small
                    primary={false}
                    icon={TrashIcon}
                    className="!px-3 text-red-400 hover:text-red-500"
                    onClick={() => handleDelete(doc._id)}
                    disabled={deletingId === doc._id}
                  >
                    {deletingId === doc._id ? "Deleting..." : ""}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={DocumentTextIcon}
          title="No Documents Yet"
          description="Start writing by creating your first document."
          actionButton={
            <Button onClick={onCreateDocument} icon={PlusIcon} primary>
              Create New Document
            </Button>
          }
        />
      )}
    </div>
  );
};

export default AllDocuments;
