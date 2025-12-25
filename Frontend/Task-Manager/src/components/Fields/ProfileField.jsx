import React from 'react';
import { HiPencil } from 'react-icons/hi';

const ProfileField = ({ label, value, onUpdateClick, update = true }) => {
  return (
    <div className="flex flex-col px-4 py-2">
      <label className="text-sm text-gray-500 mb-1">{label}</label>
      <div className="flex items-center justify-between bg-white border border-gray-400 rounded-lg px-4 py-2 shadow-sm">
        <span className="text-gray-800 truncate max-w-[200px]">{value}</span>
        {update && (
          <button
            onClick={onUpdateClick}
            className="bg-gray-200 px-1 py-1 rounded-lg cursor-pointer"
          >
            <HiPencil/>
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileField;
