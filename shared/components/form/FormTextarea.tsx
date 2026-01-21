import React from 'react';
import { Textarea } from '@heroui/react';

export interface FormTextareaProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    isRequired?: boolean;
    isDisabled?: boolean;
    description?: string;
    errorMessage?: string;
    isInvalid?: boolean;
    className?: string;
    minRows?: number;
    maxRows?: number;
    disableAutosize?: boolean;
    labelPlacement?: 'inside' | 'outside' | 'outside-left';
    variant?: 'flat' | 'bordered' | 'faded' | 'underlined';
}

const FormTextarea: React.FC<FormTextareaProps> = ({
    label,
    value,
    onChange,
    placeholder,
    isRequired = false,
    isDisabled = false,
    description,
    errorMessage,
    isInvalid = false,
    className = '',
    minRows = 3,
    maxRows,
    disableAutosize = false,
    labelPlacement = 'outside',
    variant = 'bordered',
}) => {
    return (
        <div className={`input-group ${className}`}>
            {label && labelPlacement === 'outside' && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {isRequired && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <Textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                isRequired={isRequired}
                isDisabled={isDisabled}
                description={description}
                errorMessage={errorMessage}
                isInvalid={isInvalid}
                variant={variant}
                minRows={minRows}
                maxRows={maxRows}
                disableAutosize={disableAutosize}
                labelPlacement={labelPlacement}
                classNames={{ inputWrapper: 'input-control' }}
            />
        </div>
    );
};

export default FormTextarea;
