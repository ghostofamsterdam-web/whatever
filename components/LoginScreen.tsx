import React, { useState, FormEvent, useEffect } from 'react';
import { useVault } from '../hooks/useVault';
import { KeyIcon, ShieldCheckIcon } from './icons';

interface LoginScreenProps {
  onUnlock: (password: string) => void;
  onSetup: (password: string) => void;
  vaultExists: boolean;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onUnlock, onSetup, vaultExists }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { createVault, checkPassword } = useVault();

  const isSetupMode = !vaultExists;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (isSetupMode) {
      if (password.length < 8) {
        setError('Hasło główne musi mieć co najmniej 8 znaków.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Hasła nie pasują do siebie.');
        return;
      }
      try {
        await createVault(password);
        onSetup(password);
      } catch (err) {
        setError('Nie udało się utworzyć sejfu. Spróbuj ponownie.');
      }
    } else {
      try {
        const isValid = await checkPassword(password);
        if (isValid) {
          onUnlock(password);
        } else {
          setError('Nieprawidłowe hasło główne.');
        }
      } catch (err) {
        setError('Nie udało się odblokować sejfu. Sprawdź hasło.');
      }
    }
  };

  return (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700 w-full max-w-md mx-auto animate-fade-in">
      <div className="flex flex-col items-center mb-6">
        <div className="bg-blue-600/20 p-4 rounded-full mb-4">
          <ShieldCheckIcon className="w-10 h-10 text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold text-white">{isSetupMode ? 'Stwórz swój sejf' : 'Odblokuj sejf'}</h1>
        <p className="text-gray-400 mt-2 text-center">
          {isSetupMode 
            ? 'Ustaw silne hasło główne, aby zabezpieczyć swoje dane.' 
            : 'Wprowadź swoje hasło główne, aby uzyskać dostęp.'}
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="master-password" className="text-sm font-medium text-gray-300">Hasło Główne</label>
          <div className="relative mt-2">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <KeyIcon className="h-5 w-5 text-gray-400" />
            </span>
            <input
              id="master-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="••••••••••••"
              required
            />
          </div>
        </div>
        
        {isSetupMode && (
          <div>
            <label htmlFor="confirm-password" className="text-sm font-medium text-gray-300">Potwierdź Hasło</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <KeyIcon className="h-5 w-5 text-gray-400" />
              </span>
              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="••••••••••••"
                required
              />
            </div>
          </div>
        )}

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500">
          {isSetupMode ? 'Stwórz sejf' : 'Odblokuj'}
        </button>
      </form>
    </div>
  );
};

export default LoginScreen;