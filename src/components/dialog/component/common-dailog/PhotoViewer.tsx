import { Box } from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "@redux/store";
import GlobalDialogContent from "@components/dialog/GlobalDialogContent";

const PhotoViewer: React.FC = () => {
    const payload = useSelector((state: RootState) => state.dialog.payload);

    return (
        <GlobalDialogContent
            dialogBody={
                <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    sx={{
                        backgroundColor: "rgba(0,0,0,0.9)",
                        p: { xs: 1, sm: 2 },
                        borderRadius: 2,
                        overflow: "hidden",
                        height: "60vh",
                    }}
                >
                    <Box
                        component="img"
                        src={payload}
                        alt="Full View"
                        sx={{
                            maxWidth: "100%",
                            maxHeight: "100%",
                            border: "3px solid #fff",
                            borderRadius: 2,
                            boxShadow: "0 0 25px rgba(255,255,255,0.2)",
                            objectFit: "contain",
                            transition: "transform 0.3s ease-in-out",
                            "&:hover": {
                                transform: "scale(1.02)",
                            },
                        }}
                    />
                </Box>
            }
        />
    );
};

export default PhotoViewer;
