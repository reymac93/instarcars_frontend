import React, { useState } from 'react';

interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    modalType: 'accountDeletion' | 'signOut' | 'searchDataDeletion'; // Added a modal type prop to differentiate
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ isOpen, onClose, onConfirm, modalType }) => {
    if (!isOpen) return null;

    const getModalContent = () => {
        switch (modalType) {
            case 'accountDeletion':
                return (
                    <>
                        <h2 className="text-xl font-semibold">Confirm Account Deletion</h2>
                        <p className="mt-4 text-sm text-gray-300">
                            Before you delete your account, please take a moment to understand what will happen to your data:
                        </p>
                        <ul className="mt-2 text-sm text-gray-300 list-inside pl-4">
                            <li>• Your profile details, preferences, and settings will be removed.</li>
                            <li>• Your search history, threads, and any other content you've shared will be deleted.</li>
                        </ul>
                        <p className="mt-4 text-sm text-gray-300">
                            All data will be permanently deleted 30 days after account deletion. Keep in mind that deleting your account can't be undone.
                        </p>
                    </>
                );
            case 'signOut':
                return (
                    <>
                        <h2 className="text-xl font-semibold">Sign out</h2>
                        <p className="mt-4 text-sm text-gray-300">Are you sure you want to sign out?</p>
                    </>
                );
            case 'searchDataDeletion':
                return (
                    <>
                        <h2 className="text-xl font-semibold">You sure, right?</h2>
                        <p className="mt-4 text-sm text-gray-300">
                            If you turn this off, all of your past searches will be permanently deleted and won't be used to improve Instacars’ A.I features.
                        </p>
                        <p className="mt-2 text-sm text-gray-300">
                            You can turn this back on anytime from your settings.
                        </p>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
            <div
                className="w-[400px] max-w-full p-[4px] rounded-[10px]"
                style={{
                    background: 'linear-gradient(to bottom, #3b82f6, #ffffff22)', // Gradient border
                }}
            >
                <div className="bg-black text-white rounded-[10px] p-6">
                    <div className="flex justify-between items-center">
                        <h1></h1>
                        <button onClick={onClose} className="text-white text-xl">
                            &times;
                        </button>
                    </div>
                    <div className="mt-4 text-sm text-gray-300">
                        {getModalContent()}
                    </div>
                    <div className="mt-6 flex justify-between">
                        <button
                            onClick={onClose}
                            className="w-[48%] py-2 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-black transition-colors"
                        >
                            Nevermind
                        </button>
                        <button
                            onClick={onConfirm}
                            className="w-[48%] py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
