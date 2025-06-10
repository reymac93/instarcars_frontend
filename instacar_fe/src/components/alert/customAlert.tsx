import React, { useState, FC } from "react";
import { Alert, AlertColor } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";

// Define prop types
interface CustomAlertProps {
    setHideAlert: () => void;
    content: string;
    variant: AlertColor; // "error" | "info" | "success" | "warning"
}

const CustomAlert: FC<CustomAlertProps> = ({ setHideAlert, content, variant }) => {
    const [open, setOpen] = useState<boolean>(true);

    return (
        <Snackbar
            open={open}
            autoHideDuration={10000}
            onClose={() => {
                setOpen(false);
                setHideAlert();
            }}
        >
            <Alert
                variant="outlined"
                severity={variant}
                sx={{
                    position: "fixed",
                    top: 70,
                    right: 10,
                    zIndex: 1500,
                    display: "flex",
                    alignItems: "center",
                    color: "white",
                    fontSize: "18px",
                    borderColor: "black",
                    backgroundColor: "#0a0808b8",
                    width: "auto",
                    minWidth: "250px",
                }}
            >
                {content}
            </Alert>
        </Snackbar>
    );
};

export default CustomAlert;
