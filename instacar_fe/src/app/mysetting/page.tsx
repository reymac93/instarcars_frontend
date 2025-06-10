"use client"

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { redirect } from "next/navigation";
import { useRef } from "react";
import { Switch } from '@mui/material'; // Importing the MUI Switch
import { Button } from '@mui/material'; // Importing the MUI Button
import ConfirmModal from '@/components/mysetting/confirmModal'; // Import the modal component
import { base_url } from '@/global/constants';
import { IcDefaultAvatar } from '@/components/ui/icons';
import defaultAvatar from "@/assets/avatars/default.png"
// Type definition for component's state and props
interface MySettingsPageProps { }

const MySettingsPage: React.FC<MySettingsPageProps> = () => {
    const [aiDataRetention, setAiDataRetention] = useState<boolean>(false);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [modalType, setModalType] = useState<"searchDataDeletion" | "accountDeletion" | "signOut">("searchDataDeletion");
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [user, setUser] = useState(null);
    const [isAvtLoading, setIsAvtLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [verifiedToken, setVerifiedToken] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setIsAvtLoading(true);
        const token = localStorage.getItem("token");
        if (!token) {
            setIsPageLoading(false); // still resolve loading state
            return redirect("/signin");
        }
        const verifyToken = async () => {
            try {
                const res = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify`,
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (res.data.success) {
                    setVerifiedToken(true);
                } else {
                    localStorage.removeItem("token");
                    redirect("/signin");
                }
            } catch (err) {
                localStorage.removeItem("token");
                redirect("/signin");
            }
        }
        if (!verifiedToken) {
            verifyToken();
        }
        const fetchUserInfo = async () => {
            try {
                const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/me`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setUser(res.data);
                setAvatarPreview(`${process.env.NEXT_PUBLIC_API_URL}${res.data.avatar_url}`);
                setIsAvtLoading(false);
                setAiDataRetention(res.data.ai_data);
            } catch (error) {
                console.log("❌ Failed to fetch user info:", error);
            } finally {
                setIsPageLoading(false);
            }
        };

        fetchUserInfo();
    }, []);
    // Handler for toggle switch change
    const handleSwitchChange = async (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => {
        setModalType("searchDataDeletion"); // Set modal type for search data deletion
        if(aiDataRetention) {
            // handleConfirm();
            const endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/delete-search-data`;
            const payload = { reason: "user-request", ai_data: aiDataRetention };
            await updateAPIcall(endpoint, payload);
        }else{
            setIsModalOpen(true); // Open the modal when the switch is toggled        
        }
        
    };

    // Close modal
    const handleCloseModal = async () => {
        setIsModalOpen(false);
    };
    const updateAPIcall = async (endpoint, payload) => {
        try {
            const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
            const res = await axios.post(endpoint, payload, {
                headers: {
                    Authorization: token ? `Bearer ${token}` : "",
                    "Content-Type": "application/json",
                }
            });
            if (modalType === "signOut") {
                // Optional redirect
                localStorage.removeItem("token");
                window.location.href = "/signin";
            }
            if (modalType === "accountDeletion") {
                // Optional redirect
                localStorage.removeItem("token");
                window.location.href = "/signin";
            }
            if (modalType == "searchDataDeletion") {
                setAiDataRetention((prev) => !prev);
            }
        } catch (err) {
            console.log("❌ Error:", err.response?.data || err.message);
        } finally {
            setIsModalOpen(false); // Close modal in all cases
        }
    }
    // Handle confirm action from the modal
    const handleConfirm = async () => {
        let endpoint = "";
        let payload = {};

        switch (modalType) {
            case "searchDataDeletion":
                endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/delete-search-data`;
                payload = { reason: "user-request", ai_data: aiDataRetention };
                break;
            case "accountDeletion":
                endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/delete-account`;
                payload = { confirm: true };
                break;
            case "signOut":
                endpoint = `${process.env.NEXT_PUBLIC_API_URL}/api/signout`;
                payload = {}; // optional or token-based
                break;
            default:
                console.warn("Unknown modal type");
                return;
        }
        await updateAPIcall(endpoint, payload);
    };


    // Sign out handler
    const handleSignOut = () => {
        setModalType("signOut"); // Set modal type for sign-out confirmation
        setIsModalOpen(true); // Open modal when sign-out is clicked
    };

    // Account deletion handler
    const handleDeleteAccount = () => {
        setModalType("accountDeletion"); // Set modal type for account deletion confirmation
        setIsModalOpen(true); // Open modal when delete account is clicked
    };
    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file) {

            setAvatarFile(file);
            // uploadAvatar();
            setAvatarPreview(URL.createObjectURL(file)); // temporary preview
            // Upload immediately
            uploadAvatar(file);

            // Reset input so re-selecting same file works
            e.target.value = null;
        }
    };

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };
    const uploadAvatar = async (avatar_file: any) => {
        setIsAvtLoading(true);
        const formData = new FormData();
        formData.append("avatar", avatar_file);
        try {
            const token = localStorage.getItem("token");
            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/upload-avatar`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: token ? `Bearer ${token}` : "",
                },
            });
            setIsAvtLoading(false);
        } catch (error) {
            console.log("❌ Avatar upload failed:", error);
        }
    };
    if (isPageLoading) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center bg-[#111] text-white">
                <svg className="animate-spin h-10 w-10 text-blue-400" viewBox="0 0 24 24">
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                    />
                </svg>
                <span className="ml-3 text-sm">Loading your settings...</span>
            </div>
        );
    } else {
        return (
            <div className="min-h-screen bg-[#111] text-white px-6 py-10 space-y-8">
                <h1 className="text-2xl font-semibold">My settings</h1>

                {/* Avatar */}
                {/* Avatar Upload */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="font-medium mb-1">Avatar</h2>
                        <input
                            type="file"
                            accept="image/*"
                            // onChange={handleAvatarChange}
                            ref={fileInputRef}
                            hidden
                        />
                    </div>

                    <div
                        className={`w-16 h-16 rounded-full overflow-hidden border-2 ${isAvtLoading ? "border-gray-400 animate-pulse" : "border-blue-400"} cursor-pointer`}
                    // onClick={handleAvatarClick}
                    >
                        {/* {isAvtLoading ? (
                            <div className="w-full h-full flex items-center justify-center bg-blue-300">
                                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v8z"
                                    />
                                </svg>
                            </div>
                        ) : avatarPreview ? (
                            <img
                                src={avatarPreview}
                                alt="Avatar"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-blue-300" />
                        )} */}
                        <div className="w-full h-full bg-blue-300" />
                    </div>
                </div>
                {/* Username */}
                <div>
                    <h2 className="font-medium mb-1">Username</h2>
                    <p className="text-sm text-gray-300">{user?.email}</p>
                </div>

                {/* AI Data Retention */}
                <div>
                    <h2 className="font-medium mb-1">AI Data Retention</h2>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-400 max-w-xl">
                            AI Data Retention allows Instacars to use your searches to improve AI models. Turn this setting off if you wish to exclude your data from this process.
                        </p>
                        <Switch
                            checked={aiDataRetention}
                            onChange={handleSwitchChange} // Toggle the state and open modal
                        />
                    </div>
                </div>

                {/* Active Account */}
                <div>
                    <h2 className="font-medium mb-1">Active account</h2>
                    <p className="text-sm text-gray-300">You are signed in as {user?.email}</p>
                    <button
                        onClick={handleSignOut}
                        className="border-2 border-white bg-transparent text-white md:w-[200px] w-[250px] h-[50px] font-bold rounded-[36px] hover:bg-white hover:text-black transition-colors"
                    >
                        Sign out
                    </button>
                </div>

                {/* Delete Account */}
                <div>
                    <h2 className="font-medium mb-1">Delete account</h2>
                    <p className="text-sm text-gray-400">Permanently delete your account and data</p>
                    <button
                        onClick={handleDeleteAccount}
                        className="border-2 border-white bg-transparent text-white md:w-[200px] w-[250px] h-[50px] font-bold rounded-[36px] hover:bg-white hover:text-black transition-colors"
                    >
                        Learn more
                    </button>
                </div>

                {/* FAQ */}
                <div>
                    <h2 className="font-medium mb-1">FAQ</h2>
                    <p className="text-sm text-gray-400">All the “Wait, what?” moments explained.</p>
                </div>

                {/* Feedback */}
                <div>
                    <h2 className="font-medium mb-1">Give us feedback</h2>
                    <p className="text-sm text-gray-400">Help us be better — one comment at a time.</p>
                </div>

                {/* Conditional rendering of ConfirmModal */}
                {isModalOpen && (
                    <ConfirmModal
                        isOpen={isModalOpen}
                        onClose={handleCloseModal}
                        onConfirm={handleConfirm}
                        modalType={modalType}
                    />
                )}
            </div>
        );
    }
};

export default MySettingsPage;
