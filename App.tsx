import React, { useState, useCallback, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import Vault from './components/Vault';
import { VAULT_KEY } from './constants';

function App() {
  const [masterPassword, setMasterPassword] = useState<string | null>(null);
  const [vaultExists, setVaultExists] = useState(false);

  useEffect(() => {
    try {
      setVaultExists(localStorage.getItem(VAULT_KEY) !== null);
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
  }, []);

  const handleUnlock = useCallback((password: string) => {
    setMasterPassword(password);
  }, []);

  const handleSetup = useCallback((password: string) => {
    setMasterPassword(password);
    setVaultExists(true);
  }, []);

  const handleLock = useCallback(() => {
    setMasterPassword(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        {masterPassword ? (
          <Vault masterPassword={masterPassword} onLock={handleLock} />
        ) : (
          <LoginScreen 
            onUnlock={handleUnlock} 
            onSetup={handleSetup}
            vaultExists={vaultExists} 
          />
        )}
      </div>
       <footer className="text-center text-gray-500 text-sm mt-8">
        <p>Lokalny Menedżer Haseł. Wszystkie dane są przechowywane lokalnie.</p>
        <p>&copy; 2024. Stworzone z myślą o bezpieczeństwie i prywatności.</p>
      </footer>
    </div>
  );
}

export default App;