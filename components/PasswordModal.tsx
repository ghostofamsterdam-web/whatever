import React, { useState, useEffect, FormEvent } from 'react';
import ReactDOM from 'react-dom';
import type { PasswordEntry } from '../types';
import PasswordGenerator from './PasswordGenerator';
import { XMarkIcon } from './icons';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: Omit<PasswordEntry, 'id' | 'createdAt'>, id?: string) => void;
  initialData?: PasswordEntry | null;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setUsername(initialData.username);
      setPassword(initialData.password);
    } else {
      setName('');
      setUsername('');
      setPassword('');
    }
  }, [initialData, isOpen]);
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !username || !password) {
      // Basic validation
      return;
    }
    onSave({ name, username, password }, initialData?.id);
  };
  
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-fast" onClick={onClose}>
      <div className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-lg m-4 border border-gray-700 p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">{initialData ? 'Edytuj wpis' : 'Dodaj nowy wpis'}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700 transition">
            <XMarkIcon className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Nazwa (np. strona internetowa lub aplikacja)</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="np. Google, Facebook"
              required
            />
          </div>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">Nazwa użytkownika lub Email</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="np. jan.kowalski@email.com"
              required
            />
          </div>
          
          <PasswordGenerator password={password} setPassword={setPassword} />

          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition">
              Anuluj
            </button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition">
              Zapisz
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default PasswordModal;