import React, { useState, useCallback, useEffect } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography, Paper, IconButton, CircularProgress } from '@mui/material';
import { ArrowBack, ArrowForward, Close, DeleteOutline, FileUploadOutlined, Upload, UploadFileOutlined, ZoomIn } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '@redux/reducer/snackbarMessageSlice';
import NoDataFound from '@components/common/table/NoDataFoundModule';
import { GetEventMediaService, StoreEventMediaService } from '@utils/services/events.service';
import { EventGalleryItem } from '@utils/dto/module/event.type';
import { BaseUrls } from '@utils/base-urls';

const EventGallery: React.FC<any> = ({ event_id }: { event_id: number }) => {
    const dispatch = useDispatch();
    const [campaignMedia, setCampaignMedia] = useState<EventGalleryItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [openUpload, setOpenUpload] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [uploadLoading, setUploadLoading] = useState(false);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewIndex, setPreviewIndex] = useState<number>(0);

    const fetchCampaignMedia = useCallback(async () => {
        if (!event_id) {
            return;
        }
        setIsLoading(true);
        const { code, data } = await GetEventMediaService({ event_id: event_id});
        if (code === 200 && data && data.data) {
            setCampaignMedia(data.data);
        } else {
            setCampaignMedia([
            ]);
        }
        setIsLoading(false);
    }, [event_id, dispatch]);

    useEffect(() => {
        fetchCampaignMedia();
    }, [fetchCampaignMedia]);

    const getFileType = (file: File): string => {
        const mimeType = file.type;
        const fileName = file.name.toLowerCase();
        if (mimeType.startsWith('image/')) {
            return 'image';
        } else if (mimeType.startsWith('video/')) {
            return 'video';
        }
        const extension = fileName.split('.').pop();
        const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
        const videoExtensions = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm', 'mkv', '3gp'];
        if (extension && imageExtensions.includes(extension)) {
            return 'image';
        } else if (extension && videoExtensions.includes(extension)) {
            return 'video';
        }
        return 'image';
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            if (files.length + selectedFiles.length > 3) {
                dispatch(showSnackbar({ type: "info", message: `You can upload a maximum of 3 files.` }));
                return;
            }
            setSelectedFiles((prev) => [...prev, ...files]);
        }
    };

    const handleUpload = async () => {
        if (!selectedFiles.length) {
            dispatch(showSnackbar({ type: "error", message: "Please select files to upload" }));
            return;
        }
        setUploadLoading(true);
        const formData = new FormData();
        if (event_id) {
            formData.append("event_id", String(event_id));
        }

        let index = 0;
        for (const file of selectedFiles) {
            const fileType = getFileType(file);
            formData.append(`file_type[${index}]`, fileType);
            formData.append(`photo_gallery[${index}]`, file);
            index++;
        }

        const { code } = await StoreEventMediaService(formData);

        if (code === 200) {
            dispatch(showSnackbar({ type: "success", message: "Media Uploaded Successfully" }));
            setOpenUpload(false);
            setSelectedFiles([]);
            fetchCampaignMedia();
        } else {
            dispatch(showSnackbar({ type: "error", message: "File(s) failed to upload" }));
        }

        setUploadLoading(false);
    };


    const getMediaType = (filePath: string) => {
        const extension = filePath.split('.').pop()?.toLowerCase();
        const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
        const videoExtensions = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'];
        if (extension && imageExtensions.includes(extension)) return 'image';
        if (extension && videoExtensions.includes(extension)) return 'video';
        return 'image';
    };

    const handlePreview = (index: number) => {
        setPreviewIndex(index);
        setPreviewOpen(true);
    };

    const handleNext = () => {
        setPreviewIndex((prev) => (prev + 1) % campaignMedia.length);
    };

    const handlePrev = () => {
        setPreviewIndex((prev) => (prev - 1 + campaignMedia.length) % campaignMedia.length);
    };

    const currentMedia = campaignMedia[previewIndex];

    const getMediaUrl = (filePath: string) => {
        return `${BaseUrls.S3_BUCKET_CDN_URL.url}/${filePath}`;
    };

    const handleRemoveFile = (index: number) => {
        setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    };
    return (
        <Box sx={{ px: { xs: 1, md: 2 } }}>
            <Box sx={{ mx: 'auto', mb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', }} >
                <Box>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: '#1a3c34', mb: 1, letterSpacing: '-0.5px', }} >
                        Camp Media Gallery
                    </Typography>
                    <Box sx={{ width: 100, height: 4, bgcolor: 'linear-gradient(90deg, #1a3c34 0%, #4caf50 100%)', borderRadius: 2, }} />
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Upload />}
                    onClick={() => setOpenUpload(true)}
                    sx={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)', }}
                    disabled={isLoading}
                >
                    Upload Media
                </Button>
            </Box>
            {
                campaignMedia.length === 0 && !isLoading && (
                    <NoDataFound height={''} moduleName={'Media Gallary'} />
                )
            }
            {isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {campaignMedia && campaignMedia?.map((media, idx) => {
                        const mediaUrl = getMediaUrl(media.photo_file_path);

                        return (
                            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={`${media.id}-${idx}`} >
                                <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden', bgcolor: '#fff', position: 'relative', transition: 'all 0.3s ease', '&:hover .zoom-button': { opacity: 1 }, }} >
                                    {media.file_type === 'image' ? (
                                        <img
                                            src={mediaUrl}
                                            alt={`Gallery ${idx}`}
                                            loading="lazy"
                                            style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block', }}
                                            onError={(e) => {
                                                e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
                                            }}
                                        />
                                    ) : (
                                        <video
                                            controls
                                            style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block', }}
                                        >
                                            <source src={mediaUrl} type="video/mp4" />
                                            <track kind="captions" srcLang="en" label="English captions" />
                                            Your browser does not support the video tag.
                                        </video>
                                    )}
                                    <IconButton
                                        className="zoom-button"
                                        onClick={() => handlePreview(idx)}
                                        sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(0,0,0,0.6)', color: '#fff', opacity: 0, transition: 'opacity 0.3s ease', '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' }, }}
                                    >
                                        <ZoomIn />
                                    </IconButton>
                                    <Box sx={{ position: 'absolute', bottom: 8, left: 8, bgcolor: 'rgba(0,0,0,0.6)', color: '#fff', px: 1, py: 0.5, borderRadius: 1, fontSize: '0.75rem' }}>
                                        {media.file_type}
                                    </Box>
                                </Paper>
                            </Grid>
                        );
                    })}
                </Grid>
            )}


            {/* Upload Dialog */}
            <Dialog open={openUpload} onClose={() => setOpenUpload(false)} fullWidth maxWidth="sm" slotProps={{ paper: { sx: { borderRadius: 3, bgcolor: '#fff' } } }} >
                <DialogTitle sx={{ fontWeight: 700, color: '#1a3c34', fontSize: '1.5rem' }}>
                    Upload Media
                </DialogTitle>
                <DialogContent>
                    <Box
                        sx={{
                            border: '2px dashed #4caf50',
                            borderRadius: 3,
                            p: 3,
                            textAlign: 'center',
                            mt: 2,
                            bgcolor: '#f8fafc',
                            transition: 'border-color 0.3s ease',
                            '&:hover': { borderColor: '#1a3c34' },
                        }}
                    >
                        <input
                            type="file"
                            id="file-upload"
                            multiple
                            accept="image/*,video/*"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                            disabled={selectedFiles.length >= 3}
                        />

                        <label htmlFor="file-upload">
                            <Button
                                variant="outlined"
                                endIcon={<UploadFileOutlined />}
                                component="span"
                                disabled={selectedFiles.length >= 3}
                                sx={{ mt: 2, borderRadius: '8px', textTransform: 'none' }}
                            >
                                {selectedFiles.length >= 3 ? "Limit Reached" : "Browse Files"}
                            </Button>
                        </label>

                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                            Drag & drop or click to upload images and videos
                        </Typography>

                        <Typography variant="body2" sx={{ mt: 1, fontWeight: 500 }}>
                            {selectedFiles.length} / 3 files selected
                        </Typography>
                    </Box>

                    <Box sx={{ mt: 3, maxHeight: 200, overflowY: 'auto', px: 1 }}>
                        {selectedFiles && selectedFiles.map((file, index) => {
                            const fileType = getFileType(file);
                            return (
                                <Box
                                    key={index + ''}
                                    sx={{
                                        mt: 1,
                                        p: 1.5,
                                        borderRadius: 2,
                                        bgcolor: '#e8f5e9',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
                                    }}
                                >
                                    {/* File Name + Size */}
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: '#1a3c34',
                                            flex: 1,
                                            fontWeight: 500,
                                        }}
                                    >
                                        {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                                    </Typography>

                                    {/* File Type Tag */}
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            color: '#4caf50',
                                            fontWeight: 600,
                                            ml: 2,
                                            px: 1.5,
                                            py: 0.5,
                                            bgcolor: 'rgba(76, 175, 80, 0.12)',
                                            borderRadius: 1
                                        }}
                                    >
                                        {fileType.toUpperCase()}
                                    </Typography>

                                    {/* ❌ Remove Button */}
                                    <IconButton
                                        color="error"
                                        size="small"
                                        onClick={() => handleRemoveFile(index)}
                                        sx={{ ml: 1 }}
                                    >
                                        <DeleteOutline fontSize="small" />
                                    </IconButton>
                                </Box>
                            );
                        })}
                    </Box>

                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2, backgroundColor: '#ffff' }}>
                    <Button
                        onClick={() => {
                            setOpenUpload(false);
                            setSelectedFiles([]);
                        }}
                        sx={{ color: '#1a3c34', fontWeight: 600, px: 3, borderRadius: 8, }}
                        disabled={uploadLoading}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleUpload}
                        sx={{ fontWeight: 600, }}
                        disabled={uploadLoading || selectedFiles.length === 0}
                        startIcon={uploadLoading ? <CircularProgress size={20} /> : <FileUploadOutlined />}
                    >
                        {uploadLoading ? 'Uploading...' : 'Upload'}
                    </Button>
                </DialogActions>
            </Dialog>
            {/* Preview Dialog */}
            {currentMedia && (
                <Dialog
                    open={previewOpen}
                    onClose={() => setPreviewOpen(false)}
                    fullScreen
                    slotProps={{ transition: { timeout: 400 } }}
                >
                    <Box sx={{ bgcolor: 'rgba(0,0,0,0.9)', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', p: { xs: 2, sm: 4 }, }} >
                        <IconButton
                            onClick={() => setPreviewOpen(false)}
                            sx={{ position: 'absolute', top: 16, right: 16, bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }, zIndex: 10, }}
                        >
                            <Close fontSize="large" />
                        </IconButton>

                        <Box sx={{ width: '100%', maxWidth: 1200, maxHeight: '80vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', }} >
                            {currentMedia.file_type === 'image' ? (
                                <img
                                    src={getMediaUrl(currentMedia?.photo_file_path)}
                                    alt={`Preview ${previewIndex}`}
                                    style={{
                                        width: '100%',
                                        maxHeight: '80vh',
                                        objectFit: 'contain',
                                        borderRadius: 8,
                                        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                                    }}
                                />
                            ) : (
                                <video
                                    controls
                                    autoPlay
                                    muted
                                    style={{
                                        width: '100%',
                                        maxHeight: '80vh',
                                        objectFit: 'contain',
                                        borderRadius: 8,
                                        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                                    }}
                                >
                                        <source src={getMediaUrl(currentMedia.photo_file_path)} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            )}

                            {campaignMedia.length > 1 && (
                                <>
                                    <IconButton
                                        onClick={handlePrev}
                                        sx={{ position: 'absolute', left: { xs: 8, sm: 16 }, bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }, p: { xs: 1, sm: 1.5 }, }}
                                    >
                                        <ArrowBack fontSize="large" />
                                    </IconButton>
                                    <IconButton
                                        onClick={handleNext}
                                        sx={{ position: 'absolute', right: { xs: 8, sm: 16 }, bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }, p: { xs: 1, sm: 1.5 }, }}
                                    >
                                        <ArrowForward fontSize="large" />
                                    </IconButton>
                                </>
                            )}
                        </Box>

                        <Typography variant="caption" sx={{ color: '#fff', mt: 2, opacity: 0.8, textAlign: 'center', }} >
                            {`${previewIndex + 1} of ${campaignMedia.length}`} • {getMediaType(currentMedia.photo_file_path)}
                        </Typography>
                    </Box>
                </Dialog>
            )}
        </Box>
    );
};
export default EventGallery;