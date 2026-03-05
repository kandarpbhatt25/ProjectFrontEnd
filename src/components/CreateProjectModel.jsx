import React from 'react';
import { ArrowPathIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Modal, InputField, Button } from './SharedUI';

const CreateProjectModal = React.memo(({
  isOpen,
  onClose,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => { onClose(); }}
      title="Create New Project"
    >
      {/* Early access message */}
      <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-blue-900 via-black to-gray-900 border border-blue-800 shadow text-white text-center">
        <h2 className="text-lg font-semibold mb-1">Early Access</h2>
        <p>
          The developer is actively building new features and magic behind the scenes.<br />
          <span className="text-blue-300 font-medium">You may use "Create Document" for now because it has everything you need!</span><br />
<br />
          <span className="italic text-sm text-gray-400">We feel fortunate to have you on this journey.</span>
        </p>
      </div>
     
    </Modal>
  );
});

export default CreateProjectModal;
