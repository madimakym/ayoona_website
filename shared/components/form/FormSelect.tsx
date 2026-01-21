import React from 'react';
import { Select, SelectItem } from '@heroui/react';

export interface SelectOption {
    key: string | number;
    label: string;
    value?: string | number;
    description?: string;
    startContent?: React.ReactNode;
    endContent?: React.ReactNode;
}

export interface FormSelectProps {
    label?: string;
    value: string | number;
    onChange: (value: string) => void;
    options: SelectOption[];
    placeholder?: string;
    isRequired?: boolean;
    isDisabled?: boolean;
    isLoading?: boolean;
    description?: string;
    errorMessage?: string;
    isInvalid?: boolean;
    className?: string;
    labelPlacement?: 'inside' | 'outside' | 'outside-left';
    variant?: 'flat' | 'bordered' | 'faded' | 'underlined';
    selectionMode?: 'single' | 'multiple';
    selectedKeys?: Set<string>;
    onSelectionChange?: (keys: any) => void;
    defaultSelectedKeys?: string[];
}

const FormSelect: React.FC<FormSelectProps> = ({
    label,
    onChange,
    options,
    placeholder,
    isRequired = false,
    isDisabled = false,
    isLoading = false,
    description,
    errorMessage,
    isInvalid = false,
    className = '',
    labelPlacement = 'outside',
    variant = 'bordered',
    selectionMode = 'single',
    selectedKeys,
    onSelectionChange,
    defaultSelectedKeys,
}) => {
    // Fonction pour extraire la valeur de l'événement
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onChange(e.target.value);
    };

    return (
        <div className={`input-group ${className}`}>
            {label && labelPlacement === 'outside' && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {isRequired && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <Select
                selectedKeys={selectedKeys}
                onSelectionChange={onSelectionChange}
                onChange={handleChange}
                placeholder={placeholder}
                isRequired={isRequired}
                isDisabled={isDisabled}
                isLoading={isLoading}
                description={description}
                errorMessage={errorMessage}
                isInvalid={isInvalid}
                variant={variant}
                labelPlacement={labelPlacement}
                selectionMode={selectionMode}
                defaultSelectedKeys={defaultSelectedKeys}
                classNames={{
                    trigger: 'rounded-lg border-gray-400 h-12 font-[\'Quicksand\'] border-1 bg-white hover:bg-white focus-within:bg-white',
                }}
            >
                {options.map((option) => (
                    <SelectItem
                        key={option.key}
                        variant="bordered"
                        // @ts-ignore
                        value={option.value || option.key}
                        textValue={option.label}
                        startContent={option.startContent}
                        endContent={option.endContent}
                        className="select-item"
                    >
                        {option.label}
                        {option.description && (
                            <span className="text-xs text-gray-500 block">{option.description}</span>
                        )}
                    </SelectItem>
                ))}
            </Select>
        </div>
    );
};

export default FormSelect;
