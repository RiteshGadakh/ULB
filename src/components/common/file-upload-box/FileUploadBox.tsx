import { labelStyles } from "@constant/commonFunction";
import { Close, CloudUpload, Visibility } from "@mui/icons-material";
import { Box, FormLabel, IconButton, Typography } from "@mui/material";
import { useState } from "react";


interface FileUploadBoxProps {
    label: string;
    field: string;
    formik: any;
    existingFileUrl?: string;
    acceptedFormats?: string;
    maxSizeMB?: number;
}
const FileUploadBox = ({ label, field, formik, existingFileUrl, acceptedFormats = "*", maxSizeMB = 30 }: FileUploadBoxProps) => {

    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const file = formik.values[field];

    const isImage = (fileName: string) =>
        /\.(jpg|jpeg|png|gif|webp)$/i.test(fileName);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        if (selectedFile.size > maxSizeMB * 1024 * 1024) {
            formik.setFieldError(field, `Max ${maxSizeMB}MB allowed`);
            return;
        }

        formik.setFieldValue(field, selectedFile);

        if (isImage(selectedFile.name)) {
            setPreviewUrl(URL.createObjectURL(selectedFile));
        } else {
            setPreviewUrl(null);
        }
    };

    const handleRemove = (e: React.MouseEvent) => {
        e.stopPropagation();
        formik.setFieldValue(field, null);
        setPreviewUrl(null);
    };

    const handleView = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (file instanceof File) {
            window.open(URL.createObjectURL(file), "_blank");
        } else if (existingFileUrl) {
            window.open(existingFileUrl, "_blank");
        }
    };

    const hasFile = file || existingFileUrl;
    const fileName = file?.name || existingFileUrl?.split("/").pop();

    return (
        <Box>
            <FormLabel sx={labelStyles}>{label}</FormLabel>

            <Box
                onClick={() => document.getElementById(field)?.click()}
                sx={{
                    height: 48, // ✅ same as TextField
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 2,
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    backgroundColor: "#f8fafc",
                    cursor: "pointer",
                    transition: "all 0.25s ease",

                    "&:hover": {
                        backgroundColor: "#ffffff",
                        boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                    },

                    "&:focus-within": {
                        border: "2px solid #6366f1",
                        boxShadow: "0 6px 18px rgba(99,102,241,0.15)",
                    },
                }}
            >
                <input
                    id={field}
                    type="file"
                    hidden
                    accept={acceptedFormats}
                    onChange={handleFileChange}
                />

                {/* LEFT SIDE */}
                <Box display="flex" alignItems="center" gap={1}>
                    <CloudUpload sx={{ fontSize: 20, color: "#64748b" }} />

                    <Typography
                        sx={{
                            fontSize: "13px",
                            color: hasFile ? "#0f172a" : "#94a3b8",
                            fontWeight: hasFile ? 600 : 500,
                            maxWidth: 150,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {fileName || `Upload ${label}`}
                    </Typography>
                </Box>

                {/* RIGHT ACTIONS */}
                {hasFile && (
                    <Box display="flex" gap={0.5}>
                        <IconButton size="small" onClick={handleView}>
                            <Visibility fontSize="small" />
                        </IconButton>

                        <IconButton size="small" onClick={handleRemove}>
                            <Close fontSize="small" />
                        </IconButton>
                    </Box>
                )}
            </Box>

            {/* FILE SIZE */}
            {file instanceof File && (
                <Typography
                    variant="caption"
                    sx={{ ml: 0.5, color: "#64748b" }}
                >
                    {(file.size / 1024).toFixed(1)} KB
                </Typography>
            )}

            {/* ERROR */}
            {formik.touched[field] && formik.errors[field] && (
                <Typography color="error" variant="caption" sx={{ ml: 0.5 }}>
                    {formik.errors[field]}
                </Typography>
            )}
        </Box>
    );
};

export default FileUploadBox;