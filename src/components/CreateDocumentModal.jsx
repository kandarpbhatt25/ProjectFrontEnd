import React, { useState, useEffect } from "react";
import {
  Modal,
  InputField,
  Button,
  DropdownMenu,
  DropdownMenuItem,
} from "./SharedUI";
import {
  ChevronDownIcon,
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  PencilSquareIcon,
  ExclamationCircleIcon,
  FolderIcon,
  BookOpenIcon,
  AcademicCapIcon,
  ChatBubbleLeftRightIcon,
  NewspaperIcon,
  UserIcon,
  CodeBracketIcon,
  LightBulbIcon
} from "@heroicons/react/24/outline";

const statusOptions = [
  {
    label: "Draft",
    icon: PencilSquareIcon,
    color: "from-zinc-900 to-zinc-800 text-zinc-200 ring-zinc-600",
    glow: "shadow-[0_0_12px_0_rgba(100,100,120,0.2)]",
  },
  {
    label: "In Progress",
    icon: ClipboardDocumentListIcon,
    color: "from-indigo-900 to-indigo-800 text-indigo-200 ring-indigo-500",
    glow: "shadow-[0_0_16px_0_rgba(99,102,241,0.25)]",
  },
  {
    label: "Final",
    icon: CheckCircleIcon,
    color: "from-amber-900 to-amber-800 text-amber-200 ring-amber-600",
    glow: "shadow-[0_0_18px_0_rgba(251,191,36,0.20)]",
  },
];

const documentTypes = [
  {
    id: 'general',
    name: 'General Writing',
    description: 'Free-form writing for any purpose',
    icon: DocumentTextIcon,
    color: 'text-blue-400',
    bgColor: 'bg-blue-900/20',
    borderColor: 'border-blue-800/50'
  },
  {
    id: 'fiction',
    name: 'Fiction',
    description: 'Novels, short stories, creative writing',
    icon: BookOpenIcon,
    color: 'text-purple-400',
    bgColor: 'bg-purple-900/20',
    borderColor: 'border-purple-800/50'
  },
  {
    id: 'academic',
    name: 'Academic',
    description: 'Research papers, essays, thesis',
    icon: AcademicCapIcon,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-900/20',
    borderColor: 'border-emerald-800/50'
  },
  {
    id: 'business',
    name: 'Business',
    description: 'Reports, proposals, documentation',
    icon: ChatBubbleLeftRightIcon,
    color: 'text-amber-400',
    bgColor: 'bg-amber-900/20',
    borderColor: 'border-amber-800/50'
  },
  {
    id: 'content',
    name: 'Content Creation',
    description: 'Blog posts, articles, marketing copy',
    icon: NewspaperIcon,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-900/20',
    borderColor: 'border-indigo-800/50'
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Resumes, cover letters, portfolios',
    icon: UserIcon,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-900/20',
    borderColor: 'border-cyan-800/50'
  },
  {
    id: 'technical',
    name: 'Technical',
    description: 'Documentation, manuals, guides',
    icon: CodeBracketIcon,
    color: 'text-orange-400',
    bgColor: 'bg-orange-900/20',
    borderColor: 'border-orange-800/50'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Poetry, scripts, brainstorming',
    icon: LightBulbIcon,
    color: 'text-pink-400',
    bgColor: 'bg-pink-900/20',
    borderColor: 'border-pink-800/50'
  }
];

const CreateDocumentModal = ({
  isOpen,
  onClose,
  newDocumentTitle,
  setNewDocumentTitle,
  newDocumentProjectId,
  setNewDocumentProjectId,
  documentError,
  isCreatingDocument,
  handleCreateDocument,
  availableProjects = [],
}) => {
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Draft");
  const [selectedDocumentType, setSelectedDocumentType] = useState(documentTypes[0]);

  useEffect(() => {
    if (!isOpen) {
      setDescription("");
      setStatus("Draft");
      setSelectedDocumentType(documentTypes[0]);
    }
  }, [isOpen]);

  const handleSubmit = () => {
    handleCreateDocument({
      title: newDocumentTitle,
      description,
      status,
      projectId: newDocumentProjectId || null,
      documentType: selectedDocumentType.id,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3 text-3xl font-extrabold text-white tracking-tight drop-shadow-lg">
          <span className="bg-gradient-to-br from-indigo-400 via-blue-300 to-amber-300 bg-clip-text text-transparent">
            <DocumentTextIcon className="w-8 h-8 drop-shadow" />
          </span>
          <span className="bg-gradient-to-br from-indigo-400 via-blue-300 to-amber-300 bg-clip-text text-transparent">
            New Document
          </span>
        </div>
      }
      className="backdrop-blur-2xl bg-black border border-zinc-800 shadow-2xl rounded-3xl p-1"
      widthClass="max-w-4xl"
    >
      <div className="space-y-10 px-8 py-8">
        {/* Title Input */}
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-lg font-bold text-white">
            <DocumentTextIcon className="w-6 h-6 text-blue-400" />
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Chapter 1: The Beginning"
            value={newDocumentTitle}
            onChange={e => setNewDocumentTitle(e.target.value)}
            disabled={isCreatingDocument}
            required
            className="w-full rounded-xl border border-zinc-800 bg-black/80 px-5 py-3 text-lg text-white placeholder-zinc-500 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          />
        </div>

        {/* Description Input */}
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-md font-semibold text-zinc-200">
            <PencilSquareIcon className="w-5 h-5 text-indigo-300" />
            Description
          </label>
          <textarea
            id="description"
            placeholder="Brief summary of the document..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            disabled={isCreatingDocument}
            rows={3}
            className="w-full rounded-xl border border-zinc-800 bg-black/80 px-5 py-3 text-md text-white placeholder-zinc-500 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
          />
        </div>

        {/* Document Type Selection */}
        <div>
          <label className="block text-zinc-100 text-lg font-bold mb-6 tracking-wide">
            Document Type
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
            {documentTypes.map((type) => {
              const IconComponent = type.icon;
              const isSelected = selectedDocumentType.id === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  className={`
                    group relative flex flex-col items-start gap-3 min-w-[220px] p-6 rounded-2xl border-2 transition-all duration-200 bg-black
                    ${isSelected ? 'border-blue-400 ring-2 ring-blue-400 shadow-2xl scale-105 z-10' : 'border-zinc-700 hover:border-blue-400 hover:shadow-lg'}
                  `}
                  onClick={() => setSelectedDocumentType(type)}
                  disabled={isCreatingDocument}
                  style={{ minHeight: '120px' }}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <IconComponent className={`w-7 h-7 ${type.color}`} />
                    <span className="font-bold text-lg text-zinc-100 drop-shadow-sm leading-tight">{type.name}</span>
                  </div>
                  <span className="text-sm text-zinc-300 leading-snug break-words whitespace-pre-line">{type.description}</span>
                  {isSelected && (
                    <CheckCircleIcon className="absolute top-3 right-3 w-6 h-6 text-blue-400 drop-shadow" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Pills */}
        <div>
          <label className="block text-zinc-300 text-[15px] font-bold mb-3 tracking-wide">
            Status
          </label>
          <div className="flex gap-4">
            {statusOptions.map(({ label, icon: Icon, color, glow }) => (
              <button
                key={label}
                type="button"
                className={`
                  flex items-center gap-2 px-6 py-2 rounded-full font-semibold text-md
                  bg-gradient-to-br ${color} transition-all duration-200
                  border border-transparent relative
                  ${status === label
                    ? `ring-2 ring-blue-400 scale-105 shadow-lg ${glow}`
                    : "opacity-70 hover:opacity-100 hover:scale-105"}
                `}
                onClick={() => setStatus(label)}
                disabled={isCreatingDocument}
                aria-pressed={status === label}
              >
                <Icon className="w-5 h-5" />
                {label}
                {status === label && (
                  <CheckCircleIcon className="w-4 h-4 text-blue-300 ml-1" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Divider before project assignment */}
        <div className="border-t border-zinc-700 my-2" />

        {/* Project Assignment Dropdown */}
        {availableProjects?.length > 0 && (
          <div className="pt-2">
            <label className="block text-zinc-300 text-[15px] font-bold mb-2 tracking-wide">
              Assign to Project
            </label>
            <DropdownMenu
              trigger={
                <Button
                  type="button"
                  className="w-full flex justify-between items-center px-5 py-3 bg-gradient-to-br from-zinc-900/70 to-zinc-800/60 text-zinc-200 border border-zinc-700 shadow-inner rounded-xl"
                  primary={false}
                  icon={ChevronDownIcon}
                >
                  {newDocumentProjectId
                    ? (
                      <span className="flex items-center gap-2">
                        <FolderIcon className="w-5 h-5 text-indigo-300" />
                        {availableProjects.find((p) => p._id === newDocumentProjectId)?.name}
                      </span>
                    )
                    : <span className="italic text-zinc-400">None (Standalone Document)</span>
                  }
                </Button>
              }
            >
              <DropdownMenuItem onClick={() => setNewDocumentProjectId("")}>
                <span className="flex items-center gap-2">
                  <ExclamationCircleIcon className="w-5 h-5 text-zinc-400" />
                  None (Standalone Document)
                </span>
              </DropdownMenuItem>
              {availableProjects.map((project) => (
                <DropdownMenuItem key={project._id} onClick={() => setNewDocumentProjectId(project._id)}>
                  <span className="flex items-center gap-2">
                    <FolderIcon className="w-5 h-5 text-indigo-300" />
                    {project.name}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenu>
          </div>
        )}

        {/* Error */}
        {documentError && (
          <div className="flex items-center gap-2 text-rose-400 text-base mt-2 font-semibold">
            <ExclamationCircleIcon className="w-5 h-5" />
            {documentError}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-6">
          <Button
            onClick={onClose}
            primary={false}
            disabled={isCreatingDocument}
            className="px-7 py-3 bg-gradient-to-br from-zinc-900 to-zinc-800 text-zinc-200 border border-zinc-700 hover:shadow-lg rounded-full font-semibold text-base transition-all duration-200"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!newDocumentTitle.trim() || isCreatingDocument}
            className={`
              px-8 py-3 bg-gradient-to-br from-indigo-700 via-blue-600 to-amber-400 text-white font-bold border-0
              shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 rounded-full text-base
              ${isCreatingDocument ? "animate-pulse opacity-70" : ""}
            `}
            icon={isCreatingDocument ? DocumentTextIcon : undefined}
          >
            {isCreatingDocument ? "Creating..." : "Create Document"}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CreateDocumentModal;
