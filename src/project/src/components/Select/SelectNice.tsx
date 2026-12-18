import React, { useState, useEffect, useRef } from 'react';

import { Text } from 'components/Text';
import Button from 'components/Button';

export interface SelectOption {
    value: string;
    label: string;
}

interface SearchableSelectProps {
    options: SelectOption[];
    value?: string;
    onChange: (value: string, option: SelectOption) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    searchPlaceholder?: string;
}

export const SelectNice: React.FC<SearchableSelectProps> = ({
    options,
    value,
    onChange,
    placeholder = 'Selecciona una opción',
    disabled = false,
    className = '',
    searchPlaceholder = 'Buscar...',
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const containerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const selectedOption = options.find((option) => option.value === value);

    // Filtrar opciones basado en el término de búsqueda
    const filteredOptions = options.filter(
        (option) =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
            option.value.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    // Encontrar la primera coincidencia exacta
    const exactMatch = options.find(
        (option) =>
            option.label.toLowerCase() === searchTerm.toLowerCase() ||
            option.value.toLowerCase() === searchTerm.toLowerCase(),
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearchTerm('');
                setHighlightedIndex(-1);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isOpen]);

    const handleToggle = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
            setSearchTerm('');
            setHighlightedIndex(-1);
        }
    };

    const handleSelect = (option: SelectOption) => {
        onChange(option.value, option);
        setIsOpen(false);
        setSearchTerm('');
        setHighlightedIndex(-1);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen(true);
            }
            return;
        }

        switch (e.key) {
            case 'Escape':
                setIsOpen(false);
                setSearchTerm('');
                setHighlightedIndex(-1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex((prev) => (prev < filteredOptions.length - 1 ? prev + 1 : 0));
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : filteredOptions.length - 1));
                break;
            case 'Enter':
                e.preventDefault();
                if (exactMatch) {
                    handleSelect(exactMatch);
                } else if (highlightedIndex >= 0) {
                    handleSelect(filteredOptions[highlightedIndex]);
                } else if (filteredOptions.length > 0) {
                    handleSelect(filteredOptions[0]);
                }
                break;
        }
    };

    const clearSelection = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange('', { value: '', label: '' });
    };

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            {/* Trigger Button */}
            <button
                type="button"
                onClick={handleToggle}
                onKeyDown={handleKeyDown}
                disabled={disabled}
                className={`
          w-full p-2 mt-3 text-left bg-white border rounded-lg shadow-sm transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${
              disabled
                  ? 'bg-base-50 text-base-400 cursor-not-allowed border-base-200'
                  : 'hover:border-base-300 cursor-pointer border-base-200'
          }
          ${isOpen ? 'border-base-500 ring-2 ring-blue-500 ring-opacity-20' : ''}
        `}>
                <div className="flex items-center justify-between">
                    <span className={selectedOption ? 'text-base-900' : 'text-base-500'}>
                        {selectedOption?.label || placeholder}
                    </span>
                    <div className="flex items-center space-x-2">
                        {selectedOption && !disabled && (
                            <Button
                                text="X"
                                aria-label="Limpiar seleccion"
                                title="Limpiar seleccion"
                                typeButton="custom"
                                className="text-error font-bold hover:text-error-hover transition-colors border"
                                onClick={() => clearSelection}
                            />
                        )}
                        <Text
                            custom
                            text={'<'}
                            className={`text-error transition-transform duration-200 ${
                                isOpen ? 'transform rotate-90' : 'transform rotate-270'
                            }`}
                        />
                    </div>
                </div>
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-base-200 rounded-lg shadow-lg">
                    {/* Search Input */}
                    <div className="p-3 border-b border-base-100">
                        <div className="relative">
                            <p className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-400">
                                🔍
                            </p>
                            <input
                                ref={searchInputRef}
                                type="text"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setHighlightedIndex(-1);
                                }}
                                onKeyDown={handleKeyDown}
                                placeholder={searchPlaceholder}
                                className="w-full pl-10 pr-4 py-2 border border-base-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* Options List */}
                    <div className="max-h-60 overflow-y-auto">
                        {filteredOptions.length > 0 ? (
                            <>
                                {exactMatch && (
                                    <div className="px-3 py-2 text-xs font-medium text-blue-600 bg-base-50 border-b border-base-100">
                                        Coincidencia exacta
                                    </div>
                                )}
                                {filteredOptions.map((option, index) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => handleSelect(option)}
                                        className={`
                      w-full px-4 py-3 text-left hover:bg-base-50 transition-colors duration-150
                      ${highlightedIndex === index ? 'bg-base-50 text-base-700' : 'text-base-900'}
                      ${selectedOption?.value === option.value ? 'bg-base-100 text-base-700 font-medium' : ''}
                      ${exactMatch?.value === option.value ? 'border-l-4 border-base-500' : ''}
                    `}>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{option.label}</span>
                                            {option.value !== option.label && (
                                                <span className="text-sm text-base-500">
                                                    {option.value}
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </>
                        ) : (
                            <div className="px-4 py-8 text-center text-base-500">
                                <Text text="No Found" className="mx-auto mb-2 text-base-300" />
                                <p>No se encontraron resultados</p>
                                <p className="text-sm">Intenta con otro término de búsqueda</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
