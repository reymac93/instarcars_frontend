import { Suspense } from "react";
import EmailVerifiedClient from "./EmailVerifiedClient";

export default function EmailVerifiedPage() {
    return (
        <Suspense fallback={<p>Verifying...</p>}>
            <EmailVerifiedClient />
        </Suspense>
    );
}
