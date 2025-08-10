import React, { useState, useMemo, useEffect } from 'react';
import { useVault } from '../hooks/useVault';
import type { PasswordEntry } from '../types';
import PasswordItem from './PasswordItem';
import PasswordModal from './PasswordModal';
import { LockClosedIcon, PlusIcon, SearchIcon, ShieldCheckIcon } from './icons';

interface VaultProps {
  masterPassword: string;
  onLock: () => void;
}

const Vault: React.FC<VaultProps> = ({ masterPassword, onLock }) => {
  const { vault, loading, error, addEntry, updateEntry, deleteEntry } = useVault(masterPassword);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<PasswordEntry | null>(null);

  const filteredVault = useMemo(() => {
    if (!vault) return [];
    return vault.filter(entry =>
      entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.username.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [vault, searchQuery]);

  const handleAddClick = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (entry: PasswordEntry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const handleSaveEntry = async (entry: Omit<PasswordEntry, 'id' | 'createdAt'>, id?: string) => {
    if (id) {
      await updateEntry(id, entry);
    } else {
      await addEntry(entry);
    }
    setIsModalOpen(false);
    setEditingEntry(null);
  };
  
  if (loading) {
      return <div className="text-center text-gray-400">Ładowanie sejfu...</div>;
  }
  
  if (error) {
      return <div className="text-center text-red-400">{error}</div>;
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-6 w-full animate-fade-in">
      <header className="flex flex-col sm:flex-row justify-between items-center mb-6 pb-6 border-b border-gray-700">
        <div className="flex items-center mb-4 sm:mb-0">
            <ShieldCheckIcon className="w-8 h-8 text-blue-400 mr-3"/>
            <h1 className="text-3xl font-bold text-white">Twój sejf</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={handleAddClick} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition">
            <PlusIcon className="w-5 h-5 mr-2" />
            Dodaj wpis
          </button>
          <button onClick={onLock} className="p-2 rounded-full hover:bg-gray-700 transition" aria-label="Zablokuj sejf">
            <LockClosedIcon className="w-6 h-6 text-gray-400" />
          </button>
        </div>
      </header>

      <div className="relative mb-6">
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon className="h-5 w-5 text-gray-400" />
        </span>
        <input
          type="text"
          placeholder="Szukaj w sejfie..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>

      <main>
        {filteredVault.length > 0 ? (
          <ul className="space-y-3">
            {filteredVault.map(entry => (
              <PasswordItem
                key={entry.id}
                entry={entry}
                onEdit={() => handleEditClick(entry)}
                onDelete={() => deleteEntry(entry.id)}
              />
            ))}
          </ul>
        ) : (
          <div className="text-center py-12 px-6 bg-gray-800 rounded-lg">
            <h3 className="text-xl font-semibold text-white">Sejf jest pusty</h3>
            <p className="text-gray-400 mt-2">
              {searchQuery ? 'Nie znaleziono wpisów pasujących do Twojego wyszukiwania.' : 'Kliknij "Dodaj wpis", aby zapisać swoje pierwsze hasło.'}
            </p>
          </div>
        )}
      </main>

      {isModalOpen && (
        <PasswordModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveEntry}
          initialData={editingEntry}
        />
      )}
    </div>
  );
};

export default Vault;