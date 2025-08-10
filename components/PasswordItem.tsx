import React, { useState } from 'react';
import type { PasswordEntry } from '../types';
import { CopyIcon, EyeIcon, EyeSlashIcon, PencilIcon, TrashIcon, GlobeAltIcon } from './icons';

interface PasswordItemProps {
  entry: PasswordEntry;
  onEdit: () => void;
  onDelete: () => void;
}

const PasswordItem: React.FC<PasswordItemProps> = ({ entry, onEdit, onDelete }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [copyNotification, setCopyNotification] = useState('');
  const [faviconError, setFaviconError] = useState(false);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopyNotification(field);
    setTimeout(() => setCopyNotification(''), 2000);
  };

  const getFaviconUrl = (url: string) => {
    try {
      const urlObject = new URL(url.startsWith('http') ? url : `https://${url}`);
      return `https://www.google.com/s2/favicons?domain=${urlObject.hostname}&sz=32`;
    } catch (e) {
      return ''; // Return empty string for invalid URLs
    }
  };
  
  const favicon = getFaviconUrl(entry.name);
  const showFavicon = favicon && !faviconError;

  return (
    <li className="bg-gray-900/70 p-4 rounded-lg border border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between transition-all hover:bg-gray-800/80 hover:border-blue-500/50">
      <div className="flex items-center w-full sm:w-auto flex-grow mb-4 sm:mb-0">
        <div className="flex-shrink-0 h-10 w-10 bg-gray-700 rounded-full flex items-center justify-center mr-4">
          {showFavicon ? 
            <img 
              src={favicon} 
              alt={`${entry.name} favicon`} 
              className="h-6 w-6 rounded-full" 
              onError={() => setFaviconError(true)}
            /> 
            : 
            <GlobeAltIcon className="h-6 w-6 text-gray-400" />
          }
        </div>
        <div className="flex-grow">
          <p className="font-bold text-lg text-white break-all">{entry.name}</p>
          <div className="flex items-center text-sm text-gray-400">
            <span className="break-all">{entry.username}</span>
            <button onClick={() => handleCopy(entry.username, 'username')} className="ml-2 p-1 rounded-full hover:bg-gray-700 transition-colors">
              <CopyIcon className="w-4 h-4" />
            </button>
            {copyNotification === 'username' && <span className="text-blue-400 text-xs ml-2 animate-fade-out">Skopiowano!</span>}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
        <div className="flex items-center bg-gray-800 rounded-md px-2 py-1">
          <span className="text-gray-300 font-mono select-none">
            {isPasswordVisible ? entry.password : '••••••••••••'}
          </span>
          <button onClick={() => setIsPasswordVisible(!isPasswordVisible)} className="ml-2 p-1 rounded-full hover:bg-gray-700 transition-colors">
            {isPasswordVisible ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
          </button>
          <button onClick={() => handleCopy(entry.password, 'password')} className="ml-1 p-1 rounded-full hover:bg-gray-700 transition-colors">
            <CopyIcon className="w-5 h-5" />
          </button>
           {copyNotification === 'password' && <span className="text-blue-400 text-xs ml-2 animate-fade-out">Skopiowano!</span>}
        </div>
        <button onClick={onEdit} className="p-2 rounded-full hover:bg-gray-700 transition-colors" aria-label="Edytuj wpis">
          <PencilIcon className="w-5 h-5 text-gray-400 hover:text-white" />
        </button>
        <button onClick={onDelete} className="p-2 rounded-full hover:bg-red-500/20 transition-colors" aria-label="Usuń wpis">
          <TrashIcon className="w-5 h-5 text-gray-400 hover:text-red-400" />
        </button>
      </div>
    </li>
  );
};

export default PasswordItem;