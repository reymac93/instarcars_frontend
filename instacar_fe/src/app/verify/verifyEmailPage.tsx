"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const VerifyEmailContent = () => {
    const [status, setStatus] = useState("Verifying...");
    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    useEffect(() => {
        if (!token) {
            setStatus("Invalid or missing token.");
            return;
        }

        const verifyEmail = async () => {
            try {
                const res = await fetch("/api/verify-email", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ token }),
                });

                if (res.ok) {
                    setTimeout(() => {
                        window.location.href = "/";
                    }, 1000);
                } else {
                    const err = await res.json();
                    setStatus(`❌ Verification failed: ${err.detail || "Unknown error"}`);
                }
            } catch (e) {
                console.error("Verification error:", e);
                setStatus("❌ An error occurred during verification.");
            }
        };

        verifyEmail();
    }, [token]);

    return (
        <div className="text-center mt-20">
            <h2 className="text-2xl font-bold">{status}</h2>
        </div>
    );
};

export default VerifyEmailContent; 