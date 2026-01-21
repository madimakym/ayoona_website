'use client';
import React, { createContext, useContext, ReactNode } from 'react';
import { addToast } from "@heroui/react";

interface NotificationData {
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
}

interface NotificationContextType {
    showNotification: (data: NotificationData) => void;
    showSuccess: (title: string, message: string) => void;
    showError: (title: string, message: string) => void;
    showWarning: (title: string, message: string) => void;
    showInfo: (title: string, message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

interface NotificationProviderProps {
    children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {

    const showNotification = (data: NotificationData) => {
        addToast({
            title: data.title,
            description: data.message,
            color: data.type === 'error' ? 'danger' : data.type === 'info' ? 'default' : data.type
        });
    };

    const showSuccess = (title: string, message: string) => {
        showNotification({
            type: 'success',
            title,
            message
        });
    };

    const showError = (title: string, message: string) => {
        showNotification({
            type: 'error',
            title,
            message
        });
    };

    const showWarning = (title: string, message: string) => {
        showNotification({
            type: 'warning',
            title,
            message
        });
    };

    const showInfo = (title: string, message: string) => {
        showNotification({
            type: 'info',
            title,
            message
        });
    };

    const value: NotificationContextType = {
        showNotification,
        showSuccess,
        showError,
        showWarning,
        showInfo
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
}

export const useNotification = (): NotificationContextType => {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
};
