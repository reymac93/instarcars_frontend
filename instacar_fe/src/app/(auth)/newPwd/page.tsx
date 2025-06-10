// app/(auth)/newPwd/page.tsx
import React, { Suspense } from "react";
import NewPasswordPage from "./NewPasswordContent";

export const dynamic = "force-dynamic";

export default function Page() {
    return (
        <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
            <NewPasswordPage />
        </Suspense>
    );
}
