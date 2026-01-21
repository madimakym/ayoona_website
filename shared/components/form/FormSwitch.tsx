import React from 'react';
import { Switch } from '@heroui/react';

export interface FormSwitchProps {
    label?: string;
    isSelected: boolean;
    onValueChange: (value: boolean) => void;
    isDisabled?: boolean;
    color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    activeLabel?: string;
    inactiveLabel?: string;
    description?: string;
    className?: string;
}

const FormSwitch: React.FC<FormSwitchProps> = ({
    label,
    isSelected,
    onValueChange,
    isDisabled = false,
    color = 'success',
    size = 'md',
    activeLabel = 'Actif',
    inactiveLabel = 'Inactif',
    description,
    className = '',
}) => {
    return (
        <div className={`input-wrapper ${className}`}>
            <div className="flex items-center justify-between">
                {label && (
                    <label className="text-sm font-medium text-gray-700">
                        {label}
                    </label>
                )}
                <Switch
                    isSelected={isSelected}
                    onValueChange={onValueChange}
                    isDisabled={isDisabled}
                    color={color}
                    size={size}
                >
                    {isSelected ? activeLabel : inactiveLabel}
                </Switch>
            </div>
            {description && (
                <p className="text-xs text-gray-500 mt-1">{description}</p>
            )}
        </div>
    );
};

export default FormSwitch;
