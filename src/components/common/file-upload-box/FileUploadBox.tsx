import { labelStyles } from "@constant/commonFunction";
import { Box, Button, FormLabel, Typography, IconButton, } from "@mui/material";
import { CloudUpload, InsertDriveFile, Close, Visibility, } from "@mui/icons-material";
import { useState } from "react";

interface FileUploadBoxProps {
    label: string;
    field: string;
    formik: any;
    existingFileUrl?: string;
    acceptedFormats?: string;
    maxSizeMB?: number;
}

const FileUploadBox = ({
    label,
    field,
    formik,
    existingFileUrl,
    acceptedFormats = "*",
    maxSizeMB = 30
}: FileUploadBoxProps) => {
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
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
        } else {
            setPreviewUrl(null);
        }
    };

    const handleRemove = (e: React.MouseEvent) => {
        e.stopPropagation();
        formik.setFieldValue(field, null);
        setPreviewUrl(null);

        const input = document.getElementById(field) as HTMLInputElement;
        if (input) input.value = "";
    };

    const handleView = (e: React.MouseEvent) => {
        e.stopPropagation();

        if (file instanceof File) {
            window.open(URL.createObjectURL(file), "_blank");
        } else if (existingFileUrl) {
            window.open(existingFileUrl, "_blank");
        }
    };

    const hasNewFile = file instanceof File;
    const hasExistingFile = !hasNewFile && existingFileUrl;

    const fileName = hasNewFile
        ? file.name
        : hasExistingFile
            ? existingFileUrl?.split("/").pop()
            : null;

    const imageUrl =
        previewUrl || (hasExistingFile ? existingFileUrl : null);

    const showImage = imageUrl && isImage(fileName || "");

    return (
        <Box>
            <FormLabel sx={labelStyles}>{label}</FormLabel>

            <Box
                onClick={() => document.getElementById(field)?.click()}
                sx={{
                    border: "2px dashed #cbd5e1",
                    borderRadius: "12px",
                    textAlign: "center",
                    cursor: "pointer",
                    p: 2,
                    background: "#f8fafc",
                    position: "relative",
                    transition: "0.3s",
                    "&:hover": {
                        borderColor: "#3b82f6",
                        background: "#eff6ff",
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

                {!fileName && (
                    <>
                        <CloudUpload sx={{ fontSize: 40, color: "#94a3b8" }} />
                        <Typography fontSize={13}>
                            Click to upload {label}
                        </Typography>
                        <Typography variant="caption">
                            Max {maxSizeMB}MB
                        </Typography>
                    </>
                )}

                {fileName && (
                    <Box sx={{ position: "relative" }}>
                        {showImage ? (
                            <InsertDriveFile
                            sx={{ fontSize: 50, color: "#3b82f6" }}
                        />
                        ) : (
                            <InsertDriveFile
                                sx={{ fontSize: 50, color: "#3b82f6" }}
                            />
                        )}

                        <Box
                            sx={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                                display: "flex",
                                gap: 1,
                            }}
                        >
                            <IconButton size="small" onClick={handleView}>
                                <Visibility fontSize="small" color="info" />
                            </IconButton>

                            <IconButton size="small" onClick={handleRemove}>
                                <Close fontSize="small" />
                            </IconButton>
                        </Box>

                        {/* FILE NAME */}
                        <Typography
                            variant="body2"
                            sx={{
                                mt: 1,
                                fontWeight: 600,
                                wordBreak: "break-word",
                            }}
                        >
                            {fileName}
                        </Typography>

                        {/* SIZE */}
                        {hasNewFile && (
                            <Typography variant="caption">
                                {(file.size / 1024).toFixed(1)} KB
                            </Typography>
                        )}
                    </Box>
                )}

                {/* ERROR */}
                {formik.touched[field] && formik.errors[field] && (
                    <Typography color="error" variant="caption">
                        {formik.errors[field]}
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default FileUploadBox;