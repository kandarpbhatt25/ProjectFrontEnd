import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { Menu, X } from "lucide-react";

import { useAuth } from "../components/AuthContext.jsx";
import TornaPreloader from "../pages/TornaPreloader.jsx";
import SidebarNavigation from "../components/SidebarNavigation.jsx";
import DashboardView from "../components/DashboardView.jsx";
import ProjectsView from "../components/ProjectView.jsx";
import AchievementsView from "../components/AchievementsView.jsx";
import NotificationsView from "../components/NotificationView.jsx";
import SettingsView from "../components/SettingsView.jsx";
import CreateProjectModal from "../components/CreateProjectModel.jsx";
import CreateDocumentModal from "../components/CreateDocumentModal.jsx";
import AllDocuments from "../components/AllDocuments.jsx";
import { DashboardSkeleton } from "../components/SkeletonUI.jsx";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;
const DEV_MODE = true; 
const MOCK_USER = {
  _id: "demo-user-123",
  fullName: "Demo User",
  email: "demo@openwrite.com",
  projects: [
    {
      _id: "proj-1",
      title: "Novel Draft",
      description: "My upcoming fiction novel",
      lastEdited: new Date().toISOString(),
      totalDocuments: 3,
      wordCount: 12000,
      status: "In Progress",
      collaborators: [],
    },
    
  ],
  documents: [
    {
      _id: "doc-1",
      title: "Chapter 1",
      status: "Draft",
      createdAt: new Date().toISOString(),
    },
    {
    _id: "doc-2",
    title: "Character Notes",
    description: "Details about main protagonist",
    wordCount: 800,
    status: "Planning",
  },
  {
    _id: "doc-3",
    title: "Final Draft",
    description: "Ready for review",
    wordCount: 4500,
    status: "Completed",
  },
  ],
};



const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState("dashboard");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isCreateProjectModalOpen, setIsCreateProjectModalOpen] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [newProjectDescription, setNewProjectDescription] = useState("");
  const [projectError, setProjectError] = useState(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);

  const [isCreateDocumentModalOpen, setIsCreateDocumentModalOpen] = useState(false);
  const [newDocumentTitle, setNewDocumentTitle] = useState("");
  const [newDocumentProjectId, setNewDocumentProjectId] = useState("");
  const [documentError, setDocumentError] = useState(null);
  const [isCreatingDocument, setIsCreatingDocument] = useState(false);

  const [availableProjects, setAvailableProjects] = useState([]);

  const fetchUser = useCallback(async () => {
    if (DEV_MODE) {
  setUser(MOCK_USER);
  setAvailableProjects(MOCK_USER.projects || []);
  setIsLoading(false);
  return;
}

    const token = localStorage.getItem("accessToken");
    if (!token) {
      logout();
      navigate("/login");
      return;
    }

    try {
      const res = await axios.get(`${API_BASE_URL}/api/v1/users/current-user`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      const userData = res.data?.data;
      if (userData && userData._id) {
        setUser(userData);
        setAvailableProjects(userData.projects || []);
        setIsLoading(false);
      } else {
        console.error("Invalid user data received:", userData);
        logout();
        navigate("/login");
      }
    } catch (err) {
      console.error("Failed to fetch user:", err?.response?.data || err.message);
      if (err?.response?.status === 401) {
        logout();
        navigate("/login");
      } else {
        // For other errors, show error but don't logout
        console.error("Non-auth error during user fetch:", err);
        setIsLoading(false);
      }
    }
  }, [logout, navigate]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    if (location.state?.refresh) {
      (async () => {
        await fetchUser();
        navigate(location.pathname, { replace: true });
      })();
    }
  }, [location, fetchUser, navigate]);

  const handleRefreshUser = useCallback(async () => {
    await fetchUser();
  }, [fetchUser]);

  const handleLogout = useCallback(() => {
    logout();
    navigate("/login");
  }, [logout, navigate]);

  const handleCreateProject = useCallback(async () => {
    if (!newProjectTitle.trim()) {
      setProjectError("Project title is required.");
      return;
    }
    setIsCreatingProject(true);
    setProjectError(null);
    try {
      const response = await new Promise((resolve) =>
        setTimeout(() => {
          const newProject = {
            _id: `proj-${Date.now()}`,
            title: newProjectTitle,
            description: newProjectDescription,
            lastEdited: new Date().toISOString(),
            totalDocuments: 0,
            wordCount: 0,
            status: "Planning",
            collaborators: [],
          };
          resolve({ data: newProject });
        }, 1000)
      );

      setAvailableProjects((prev) => [...(prev || []), response.data]);
      setIsCreateProjectModalOpen(false);
      setNewProjectTitle("");
      setNewProjectDescription("");
      await handleRefreshUser();
    } catch (err) {
      console.error("Error creating project:", err);
      setProjectError("Failed to create project. Please try again.");
    } finally {
      setIsCreatingProject(false);
    }
  }, [newProjectTitle, newProjectDescription, handleRefreshUser]);

  const handleCreateDocument = useCallback(
    async ({ title, description, status, notes, projectId, templateContent }) => {
      if (!title.trim()) {
        setDocumentError("Document title is required.");
        return;
      }

      setIsCreatingDocument(true);
      setDocumentError(null);

      const token = localStorage.getItem("accessToken");

      if (!token) {
        setDocumentError("No access token found. Please log in again.");
        logout();
        navigate("/login");
        return;
      }

      try {
        // If templateContent is provided, use it as the initial page content
        const initialPages = [
          {
            id: `page-${Date.now()}`,
            title: "Main",
            content: templateContent || "<p></p>"
          }
        ];
        const payload = { title, description, status, notes, pages: initialPages };
        let response;

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        };

        if (projectId) {
          response = await axios.post(
            `${API_BASE_URL}/api/v1/projects/${projectId}/documents`,
            payload,
            config
          );
        } else {
          response = await axios.post(`${API_BASE_URL}/api/v1/documents`, payload, config);
        }

        const newDoc = response.data?.data;
        if (!newDoc?._id) throw new Error("Failed to get new document ID");

        setUser((prevUser) => ({
          ...prevUser,
          documents: [newDoc, ...(prevUser.documents || [])],
        }));

        setIsCreateDocumentModalOpen(false);
        setNewDocumentTitle("");
        setNewDocumentProjectId("");

        handleRefreshUser();

        navigate(`/documents/${newDoc._id}/edit`, {
          state: { fromDashboard: true },
        });
      } catch (err) {
        console.error("Error creating document:", err);
        setDocumentError(err.response?.data?.message || "Failed to create document. Please try again.");
      } finally {
        setIsCreatingDocument(false);
      }
    },
    [navigate, handleRefreshUser, logout]
  );

  const handleDeleteDocument = useCallback(
    async (docId) => {
      setUser((prevUser) => ({
        ...prevUser,
        documents: prevUser.documents.filter((doc) => doc._id !== docId),
      }));

      const token = localStorage.getItem("accessToken");

      try {
        await axios.delete(`${API_BASE_URL}/api/v1/documents/${docId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        });

        handleRefreshUser();
      } catch (err) {
        console.error("Failed to delete document:", err);
        handleRefreshUser();
      }
    },
    [handleRefreshUser]
  );

  const handleViewAllDocuments = () => setCurrentView("documents");

  if (isLoading || !user) {
    return <DashboardSkeleton />;
  }

  return (
  <div className="min-h-screen bg-black text-zinc-100 flex flex-col md:flex-row">

    {/* Desktop Sidebar */}
    <div className="hidden md:block">
      <SidebarNavigation
        key={user?._id || "sidebar"}
        current={currentView}
        onNav={setCurrentView}
        user={user}
        onLogout={handleLogout}
      />
    </div>

    {/* Mobile Topbar */}
    <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-950">
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="p-2 rounded-lg hover:bg-zinc-800 transition"
      >
        <Menu size={22} />
      </button>

      <span className="font-semibold text-sm tracking-wide uppercase text-zinc-400">
        {currentView}
      </span>

      <div className="w-8" />
    </div>

    {/* Mobile Sidebar Drawer */}
    {isSidebarOpen && (
      <div className="fixed inset-0 z-50 flex md:hidden">
        <div className="w-64 bg-zinc-950 border-r border-zinc-800 p-4">
          <div className="flex items-center justify-between mb-6">
            <span className="font-semibold text-zinc-400 uppercase text-sm">
              Menu
            </span>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-zinc-800"
            >
              <X size={20} />
            </button>
          </div>

          <SidebarNavigation
            key={user?._id || "sidebar-mobile"}
            current={currentView}
            onNav={(v) => {
              setCurrentView(v);
              setIsSidebarOpen(false);
            }}
            user={user}
            onLogout={() => {
              setIsSidebarOpen(false);
              handleLogout();
            }}
            isMobile
          />
        </div>

        <div
          className="flex-1 bg-black/60"
          onClick={() => setIsSidebarOpen(false)}
        />
      </div>
    )}

    {/* Main Content Area */}
    <main className="flex-1 px-4 sm:px-6 md:px-10 py-6 md:py-10 bg-gradient-to-b from-black to-zinc-950">

      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
  <button
    onClick={() => navigate("/documents/doc-1/edit")}
    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition font-semibold text-white shadow-lg"
  >
    Open Test Writing Area
  </button>
</div>

        {currentView === "dashboard" && (
          <DashboardView
            key="dashboard"
            user={user}
            onCreateProject={() => setIsCreateProjectModalOpen(true)}
            onCreateDocument={() => setIsCreateDocumentModalOpen(true)}
            onViewAllDocuments={handleViewAllDocuments}
            refreshUser={handleRefreshUser}
          />
        )}

        {currentView === "documents" && (
          <AllDocuments
            key="documents"
            documents={user?.documents || []}
            onCreateDocument={() => setIsCreateDocumentModalOpen(true)}
            onDeleteDocument={handleDeleteDocument}
            navigate={navigate}
            refreshUser={handleRefreshUser}
          />
        )}

        {currentView === "projects" && <ProjectsView key="projects" />}
        {currentView === "achievements" && <AchievementsView key="achievements" />}
        {currentView === "notifications" && <NotificationsView key="notifications" />}
        {currentView === "settings" && <SettingsView key="settings" />}

      </div>
    </main>

    {/* Modals */}
    <CreateProjectModal
      isOpen={isCreateProjectModalOpen}
      onClose={() => setIsCreateProjectModalOpen(false)}
      newProjectTitle={newProjectTitle}
      setNewProjectTitle={setNewProjectTitle}
      newProjectDescription={newProjectDescription}
      setNewProjectDescription={setNewProjectDescription}
      projectError={projectError}
      isCreatingProject={isCreatingProject}
      handleCreateProject={handleCreateProject}
      modalClassName="w-full max-w-lg mx-auto my-8 sm:my-16 rounded-2xl bg-zinc-900 p-6"
      overlayClassName="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
    />

    <CreateDocumentModal
      isOpen={isCreateDocumentModalOpen}
      onClose={() => setIsCreateDocumentModalOpen(false)}
      newDocumentTitle={newDocumentTitle}
      setNewDocumentTitle={setNewDocumentTitle}
      newDocumentProjectId={newDocumentProjectId}
      setNewDocumentProjectId={setNewDocumentProjectId}
      documentError={documentError}
      isCreatingDocument={isCreatingDocument}
      handleCreateDocument={handleCreateDocument}
      availableProjects={availableProjects}
      modalClassName="w-full max-w-lg mx-auto my-8 sm:my-16 rounded-2xl bg-zinc-900 p-6"
      overlayClassName="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
    />

  </div>
);

};

export default Dashboard;
