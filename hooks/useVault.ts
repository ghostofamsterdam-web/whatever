import { useState, useEffect, useCallback } from 'react';
import type { PasswordEntry } from '../types';
import { VAULT_KEY } from '../constants';

// This is to inform TypeScript about the CryptoJS library loaded from the CDN
declare const CryptoJS: any;

export const useVault = (masterPassword?: string) => {
  const [vault, setVault] = useState<PasswordEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const decryptVault = useCallback((password: string): PasswordEntry[] | null => {
    try {
      const encryptedVault = localStorage.getItem(VAULT_KEY);
      if (!encryptedVault) {
        return [];
      }
      const bytes = CryptoJS.AES.decrypt(encryptedVault, password);
      const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
      
      if (!decryptedData) {
        throw new Error("Decryption failed: could be wrong password.");
      }
      
      return JSON.parse(decryptedData);
    } catch (e) {
      console.error("Decryption failed", e);
      setError("Nie udało się odszyfrować sejfu. Sprawdź hasło główne.");
      return null;
    }
  }, []);
  
  const encryptAndSaveVault = useCallback((data: PasswordEntry[], password: string) => {
    try {
      if (!password) {
        throw new Error("Master password is not set.");
      }
      const ciphertext = CryptoJS.AES.encrypt(JSON.stringify(data), password).toString();
      localStorage.setItem(VAULT_KEY, ciphertext);
      setVault(data);
    } catch (e) {
        console.error("Encryption failed", e);
        setError("Wystąpił błąd podczas zapisywania danych.");
    }
  }, []);

  useEffect(() => {
    if (masterPassword) {
      setLoading(true);
      setError(null);
      // Use a timeout to allow UI to update before potentially blocking decryption
      setTimeout(() => {
        const data = decryptVault(masterPassword);
        if (data !== null) {
          setVault(data);
        }
        setLoading(false);
      }, 50);
    } else {
        setLoading(false);
    }
  }, [masterPassword, decryptVault]);

  const addEntry = useCallback(async (newEntryData: Omit<PasswordEntry, 'id' | 'createdAt'>) => {
    if (!masterPassword) return;
    const newEntry: PasswordEntry = {
        ...newEntryData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
    };
    const updatedVault = [...vault, newEntry].sort((a,b) => a.name.localeCompare(b.name));
    encryptAndSaveVault(updatedVault, masterPassword);
  }, [vault, masterPassword, encryptAndSaveVault]);
  
  const updateEntry = useCallback(async (id: string, updatedData: Omit<PasswordEntry, 'id' | 'createdAt'>) => {
    if (!masterPassword) return;
    const updatedVault = vault.map(entry => 
      entry.id === id ? { ...entry, ...updatedData } : entry
    ).sort((a,b) => a.name.localeCompare(b.name));
    encryptAndSaveVault(updatedVault, masterPassword);
  }, [vault, masterPassword, encryptAndSaveVault]);
  
  const deleteEntry = useCallback(async (id: string) => {
    if (!masterPassword) return;
    const updatedVault = vault.filter(entry => entry.id !== id);
    encryptAndSaveVault(updatedVault, masterPassword);
  }, [vault, masterPassword, encryptAndSaveVault]);
  
  const createVault = useCallback(async (password: string) => {
      encryptAndSaveVault([], password);
  }, [encryptAndSaveVault]);
  
  const checkPassword = useCallback(async (password: string) => {
      return decryptVault(password) !== null;
  }, [decryptVault]);

  return { vault, loading, error, addEntry, updateEntry, deleteEntry, createVault, checkPassword };
};