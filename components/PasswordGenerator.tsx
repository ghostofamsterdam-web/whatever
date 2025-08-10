import React, { useState, useCallback } from 'react';
import { SparklesIcon, EyeIcon, EyeSlashIcon } from './icons';

interface PasswordGeneratorProps {
    password: string;
    setPassword: (password: string) => void;
}

const PasswordGenerator: React.FC<PasswordGeneratorProps> = ({ password, setPassword }) => {
    const [length, setLength] = useState(16);
    const [includeNumbers, setIncludeNumbers] = useState(true);
    const [includeSymbols, setIncludeSymbols] = useState(true);
    const [isVisible, setIsVisible] = useState(false);

    const generatePassword = useCallback(() => {
        const lower = 'abcdefghijklmnopqrstuvwxyz';
        const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

        let charset = lower + upper;
        if (includeNumbers) charset += numbers;
        if (includeSymbols) charset += symbols;

        let newPassword = '';
        for (let i = 0; i < length; i++) {
            newPassword += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        setPassword(newPassword);
    }, [length, includeNumbers, includeSymbols, setPassword]);

    return (
        <div className="space-y-4 bg-gray-900/50 p-4 rounded-lg">
             <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Hasło</label>
                <div className="relative">
                    <input
                        id="password"
                        type={isVisible ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition pr-20"
                        placeholder="Wpisz lub wygeneruj hasło"
                        required
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 space-x-2">
                         <button type="button" onClick={() => setIsVisible(!isVisible)} className="p-1 rounded-full hover:bg-gray-600">
                             {isVisible ? <EyeSlashIcon className="w-5 h-5 text-gray-400"/> : <EyeIcon className="w-5 h-5 text-gray-400" />}
                        </button>
                        <button type="button" onClick={generatePassword} className="p-1 rounded-full hover:bg-gray-600" title="Wygeneruj nowe hasło">
                            <SparklesIcon className="w-5 h-5 text-blue-400" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div className="col-span-1 sm:col-span-1">
                    <label htmlFor="length" className="block text-xs font-medium text-gray-400">Długość: {length}</label>
                    <input
                        id="length"
                        type="range"
                        min="8"
                        max="32"
                        value={length}
                        onChange={(e) => setLength(parseInt(e.target.value, 10))}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    />
                </div>
                <div className="flex items-center space-x-2">
                    <input
                        id="includeNumbers"
                        type="checkbox"
                        checked={includeNumbers}
                        onChange={(e) => setIncludeNumbers(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="includeNumbers" className="text-sm text-gray-300">Cyfry (123)</label>
                </div>
                <div className="flex items-center space-x-2">
                    <input
                        id="includeSymbols"
                        type="checkbox"
                        checked={includeSymbols}
                        onChange={(e) => setIncludeSymbols(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="includeSymbols" className="text-sm text-gray-300">Symbole (!@#)</label>
                </div>
            </div>
        </div>
    );
};

export default PasswordGenerator;