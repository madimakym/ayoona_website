'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Modal, ModalContent, ModalBody, Button } from "@heroui/react";

interface SimpleModalData {
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
    icon?: string;
    buttonText?: string;
    onClose?: () => void;
}

interface ConfirmationModalData {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmColor?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
    onConfirm: () => void;
    onCancel?: () => void;
}

interface ModalContextType {
    showSimpleModal: (data: SimpleModalData) => void;
    showConfirmationModal: (data: ConfirmationModalData) => void;
    showSuccess: (title: string, message: string, onClose?: () => void) => void;
    showError: (title: string, message: string, onClose?: () => void) => void;
    showWarning: (title: string, message: string, onClose?: () => void) => void;
    showInfo: (title: string, message: string, onClose?: () => void) => void;
    hideModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

interface ModalProviderProps {
    children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [modalType, setModalType] = useState<'simple' | 'confirmation'>('simple');
    const [simpleModalData, setSimpleModalData] = useState<SimpleModalData | null>(null);
    const [confirmationModalData, setConfirmationModalData] = useState<ConfirmationModalData | null>(null);

    const getIcon = (type: string) => {
        switch (type) {
            case 'success':
                return '/img/icons-success.png';
            case 'error':
                return '/img/icons-error.png';
            case 'warning':
                return '/img/icons-warning.png';
            default:
                return '/img/icons-info.png';
        }
    };

    const getButtonColor = (type: string) => {
        switch (type) {
            case 'success':
                return 'bg-[#3FC057]';
            case 'error':
                return 'bg-red-500';
            case 'warning':
                return 'bg-yellow-500';
            default:
                return 'bg-blue-500';
        }
    };

    const showSimpleModal = (data: SimpleModalData) => {
        setSimpleModalData(data);
        setModalType('simple');
        setIsOpen(true);
    };

    const showConfirmationModal = (data: ConfirmationModalData) => {
        setConfirmationModalData(data);
        setModalType('confirmation');
        setIsOpen(true);
    };

    const showSuccess = (title: string, message: string, onClose?: () => void) => {
        showSimpleModal({
            type: 'success',
            title,
            message,
            buttonText: 'Fermer',
            onClose
        });
    };

    const showError = (title: string, message: string, onClose?: () => void) => {
        showSimpleModal({
            type: 'error',
            title,
            message,
            buttonText: 'Fermer',
            onClose
        });
    };

    const showWarning = (title: string, message: string, onClose?: () => void) => {
        showSimpleModal({
            type: 'warning',
            title,
            message,
            buttonText: 'Fermer',
            onClose
        });
    };

    const showInfo = (title: string, message: string, onClose?: () => void) => {
        showSimpleModal({
            type: 'info',
            title,
            message,
            buttonText: 'Fermer',
            onClose
        });
    };

    const hideModal = () => {
        setIsOpen(false);
        setSimpleModalData(null);
        setConfirmationModalData(null);
    };

    const handleSimpleModalClose = () => {
        if (simpleModalData?.onClose) {
            simpleModalData.onClose();
        }
        hideModal();
    };

    const handleConfirmationConfirm = () => {
        if (confirmationModalData?.onConfirm) {
            confirmationModalData.onConfirm();
        }
        hideModal();
    };

    const handleConfirmationCancel = () => {
        if (confirmationModalData?.onCancel) {
            confirmationModalData.onCancel();
        }
        hideModal();
    };

    const value: ModalContextType = {
        showSimpleModal,
        showConfirmationModal,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        hideModal
    };

    return (
        <ModalContext.Provider value={value}>
            {children}

            <Modal
                isOpen={isOpen}
                onOpenChange={setIsOpen}
                isDismissable={false}
                hideCloseButton
            >
                <ModalContent>
                    <ModalBody>
                        {modalType === 'simple' && simpleModalData && (
                            <>
                                <img
                                    src={simpleModalData.icon || getIcon(simpleModalData.type)}
                                    alt={simpleModalData.type}
                                    className="mx-auto mb-0 w-30"
                                />
                                <h4 className="text-[22px] font-semibold text-center">
                                    {simpleModalData.title}
                                </h4>
                                <p className="text-gray-500 text-[15px] mt-2 text-center">
                                    {simpleModalData.message}
                                </p>
                                <Button
                                    className={`btn w-full ${getButtonColor(simpleModalData.type)} mt-3 mb-3 text-white px-8 py-3 rounded-lg font-semibold`}
                                    onPress={handleSimpleModalClose}
                                >
                                    {simpleModalData.buttonText || 'Fermer'}
                                </Button>
                            </>
                        )}

                        {modalType === 'confirmation' && confirmationModalData && (
                            <>
                                <h4 className="text-[22px] font-semibold text-center">
                                    {confirmationModalData.title}
                                </h4>
                                <p className="text-gray-500 text-[15px] mt-2 text-center">
                                    {confirmationModalData.message}
                                </p>
                                <div className="flex gap-3 mt-4">
                                    <Button
                                        className="btn w-full bg-gray-300 text-black-500 px-8 py-3 rounded-lg font-semibold"
                                        onPress={handleConfirmationCancel}
                                    >
                                        {confirmationModalData.cancelText || 'Annuler'}
                                    </Button>
                                    <Button
                                        className={`btn w-full ${confirmationModalData.confirmColor === 'danger' ? 'bg-red-500' :
                                                confirmationModalData.confirmColor === 'warning' ? 'bg-yellow-500' :
                                                    confirmationModalData.confirmColor === 'success' ? 'bg-[#3FC057]' :
                                                        'bg-blue-500'
                                            } text-white px-8 py-3 rounded-lg font-semibold`}
                                        onPress={handleConfirmationConfirm}
                                    >
                                        {confirmationModalData.confirmText || 'Confirmer'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </ModalBody>
                </ModalContent>
            </Modal>
        </ModalContext.Provider>
    );
};

export const useModal = (): ModalContextType => {
    const context = useContext(ModalContext);
    if (context === undefined) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
};
