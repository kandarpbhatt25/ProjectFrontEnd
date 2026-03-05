import React, { useState, useEffect } from 'react';
import { FolderOpenIcon, PlusIcon, TrashIcon, PencilIcon } from "@heroicons/react/24/outline";
import { SectionHeader, EmptyState, Card, Button } from './SharedUI';
import { useAuth } from './AuthContext';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BASE_URL;
const DEV_MODE = true; // set to false before final submission
const MOCK_PROJECTS = [
  {
    _id: "proj-1",
    name: "Fiction Novel",
    description: "My upcoming fantasy novel",
    totalDocuments: 5,
    status: "In Progress",
    updatedAt: new Date(),
  },
  {
    _id: "proj-2",
    name: "Research Paper",
    description: "AI in Modern Education",
    totalDocuments: 2,
    status: "Planning",
    updatedAt: new Date(),
  },
  {
    _id: "proj-3",
    name: "Blog Series",
    description: "Productivity techniques",
    totalDocuments: 8,
    status: "Completed",
    updatedAt: new Date(),
  },
];


const ProjectsView = React.memo(() => {
  const { currentUser } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch projects from backend
  const fetchProjects = async () => {

  if (DEV_MODE) {
    setProjects(MOCK_PROJECTS);
    setLoading(false);
    return;
  }

  try {
    setLoading(true);
    const token = localStorage.getItem("accessToken");

    const response = await axios.get(`${API_BASE_URL}/api/v1/projects`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    if (response.data.success) {
      setProjects(response.data.data || []);
    }
  } catch (err) {
    console.error('Error fetching projects:', err);
    setError('Failed to load projects');
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
  if (DEV_MODE) {
    fetchProjects();
  } else if (currentUser) {
    fetchProjects();
  }
}, [currentUser]);


  if (loading) {
    return (
      <div className="flex-1 p-8 overflow-y-auto bg-black font-inter">
        <SectionHeader title="All Projects" description="A comprehensive list of all your creative endeavors." />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 p-8 overflow-y-auto bg-black font-inter">
        <SectionHeader title="All Projects" description="A comprehensive list of all your creative endeavors." />
        <div className="text-red-400 text-center">{error}</div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="flex-1 p-8 overflow-y-auto bg-black font-inter">
        <SectionHeader title="All Projects" description="A comprehensive list of all your creative endeavors." />
        <EmptyState 
          icon={FolderOpenIcon} 
          title="No Projects Yet!" 
          description="Create your first project to organize your writing." 
        />
      </div>
    );
  }

  return (
  <div className="flex-1 px-6 md:px-10 py-8 bg-gradient-to-b from-black to-zinc-950">

    <SectionHeader
      title="All Projects"
      description="Organize and manage your creative work."
    />

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
      {projects.map((project) => (
        <Card
          key={project._id}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-all duration-200"
        >
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {project.name}
            </h3>

            <p className="text-sm text-zinc-500 mb-4 line-clamp-2">
              {project.description || "No description provided."}
            </p>

            <div className="flex items-center gap-4 text-xs text-zinc-400">
              <span>{project.totalDocuments || 0} documents</span>
              <span>{project.status || "Active"}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-zinc-800">
            <span className="text-xs text-zinc-500">
              Updated: {new Date(project.updatedAt).toLocaleDateString()}
            </span>

            <Button size="sm" variant="outline">
              View Project
            </Button>
          </div>
        </Card>
      ))}
    </div>

  </div>
);

});

export default ProjectsView;