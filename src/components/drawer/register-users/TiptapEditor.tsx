import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";

import {
    Box,
    IconButton,
    Tooltip,
    Paper,
    Divider,
    Menu,
    MenuItem,
    Button,
} from "@mui/material";

import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";
import StrikethroughSIcon from "@mui/icons-material/StrikethroughS";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import UndoIcon from "@mui/icons-material/Undo";
import RedoIcon from "@mui/icons-material/Redo";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";
import CodeIcon from "@mui/icons-material/Code";
import HorizontalRuleIcon from "@mui/icons-material/HorizontalRule";
import ClearIcon from "@mui/icons-material/Clear";
import HighlightIcon from "@mui/icons-material/Highlight";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import "./RichEditor.css";

interface Props {
    value?: string;
    onChange?: (html: string) => void;
}

export default function RichTextEditor({ value = "", onChange }: Props) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
            Highlight,
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
            
        ],
        content: value,
        autofocus: "start",   // <<< ADD THIS
        onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
    });

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const openMenu = Boolean(anchorEl);
    
    useEffect(() => {
        if (editor) {
            editor.commands.focus("start");
        }
    }, [editor]);
    if (!editor) return null;

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 1,
                overflow: "hidden",
                background: "#ffffff",
                border: "1px solid #dedede",
                boxShadow: "0 4px 25px rgba(0,0,0,0.08)",
            }}
        >
            {/* Toolbar */}
            <Box
                sx={{
                    display: "flex",
                    gap: 1,
                    p: 1.1,
                    flexWrap: "wrap",
                    alignItems: "center",
                    background: "linear-gradient(90deg, #fafafa, #ffffff)",
                    borderBottom: "1px solid #eaeaea",
                }}
            >
                {/* Heading Dropdown */}
                <Button
                    variant="outlined"
                    size="small"
                    sx={{ textTransform: "none", borderRadius: 2 }}
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    endIcon={<ArrowDropDownIcon />}
                >
                    Heading
                </Button>

                <Menu
                    anchorEl={anchorEl}
                    open={openMenu}
                    onClose={() => setAnchorEl(null)}
                >
                    {[1, 2, 3, 4, 5, 6].map((level) => (
                        <MenuItem
                            key={level}
                            onClick={() => {
                                editor
                                    .chain()
                                    .focus()
                                    .toggleHeading({ level: level as 1 | 2 | 3 | 4 | 5 | 6 })
                                    .run();
                                setAnchorEl(null);
                            }}
                        >
                            H{level}
                        </MenuItem>
                    ))}
                </Menu>


                {/* Text Formatting */}
                {[
                    { icon: <FormatBoldIcon />, handler: () => editor.chain().focus().toggleBold().run(), active: "bold" },
                    { icon: <FormatItalicIcon />, handler: () => editor.chain().focus().toggleItalic().run(), active: "italic" },
                    { icon: <FormatUnderlinedIcon />, handler: () => editor.chain().focus().toggleUnderline().run(), active: "underline" },
                    { icon: <StrikethroughSIcon />, handler: () => editor.chain().focus().toggleStrike().run(), active: "strike" },
                ].map((btn, i) => (
                    <Tooltip title="Format" key={i}>
                        <IconButton
                            onClick={btn.handler}
                            className={`editor-btn ${editor.isActive(btn.active) ? "active" : ""}`}
                        >
                            {btn.icon}
                        </IconButton>
                    </Tooltip>
                ))}

                <Divider orientation="vertical" flexItem />

                {/* Alignment */}
                {[
                    { icon: <FormatAlignLeftIcon />, key: "left" },
                    { icon: <FormatAlignCenterIcon />, key: "center" },
                    { icon: <FormatAlignRightIcon />, key: "right" },
                    { icon: <FormatAlignJustifyIcon />, key: "justify" },
                ].map((btn, i) => (
                    <Tooltip title={`Align ${btn.key}`} key={i}>
                        <IconButton
                            onClick={() => editor.chain().focus().setTextAlign(btn.key).run()}
                            className={`editor-btn ${editor.isActive({ textAlign: btn.key }) ? "active" : ""}`}
                        >
                            {btn.icon}
                        </IconButton>
                    </Tooltip>
                ))}

                <Divider orientation="vertical" flexItem />

                {/* Lists */}
                {[
                    { icon: <FormatListBulletedIcon />, handler: () => editor.chain().focus().toggleBulletList().run(), active: "bulletList" },
                    { icon: <FormatListNumberedIcon />, handler: () => editor.chain().focus().toggleOrderedList().run(), active: "orderedList" },
                ].map((btn, i) => (
                    <Tooltip title="List Option" key={i}>
                        <IconButton
                            onClick={btn.handler}
                            className={`editor-btn ${editor.isActive(btn.active) ? "active" : ""}`}
                        >
                            {btn.icon}
                        </IconButton>
                    </Tooltip>
                ))}

                <Tooltip title="Quote">
                    <IconButton
                        onClick={() => editor.chain().focus().toggleBlockquote().run()}
                        className={`editor-btn ${editor.isActive("blockquote") ? "active" : ""}`}
                    >
                        <FormatQuoteIcon />
                    </IconButton>
                </Tooltip>

                {/* Extra Options */}
                <Divider orientation="vertical" flexItem />

                <Tooltip title="Code Block">
                    <IconButton
                        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                        className={`editor-btn ${editor.isActive("codeBlock") ? "active" : ""}`}
                    >
                        <CodeIcon />
                    </IconButton>
                </Tooltip>

                <Tooltip title="Horizontal Line">
                    <IconButton
                        onClick={() => editor.chain().focus().setHorizontalRule().run()}
                        className="editor-btn"
                    >
                        <HorizontalRuleIcon />
                    </IconButton>
                </Tooltip>

                <Tooltip title="Highlight">
                    <IconButton
                        onClick={() => editor.chain().focus().toggleHighlight().run()}
                        className={`editor-btn ${editor.isActive("highlight") ? "active" : ""}`}
                    >
                        <HighlightIcon />
                    </IconButton>
                </Tooltip>

                <Tooltip title="Clear Formatting">
                    <IconButton
                        onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
                        className="editor-btn"
                    >
                        <ClearIcon />
                    </IconButton>
                </Tooltip>

                <Divider orientation="vertical" flexItem />

                {/* Undo/Redo */}
                <Tooltip title="Undo">
                    <IconButton className="editor-btn" onClick={() => editor.chain().focus().undo().run()}>
                        <UndoIcon />
                    </IconButton>
                </Tooltip>

                <Tooltip title="Redo">
                    <IconButton className="editor-btn" onClick={() => editor.chain().focus().redo().run()}>
                        <RedoIcon />
                    </IconButton>
                </Tooltip>
            </Box>

            {/* Content */}
            <Box sx={{ maxHeight: '72vh', minHeight:'72vh', overflowY:'auto', p:1}}> 
            <EditorContent editor={editor} className="premium-editor-body" />
            </Box>
        </Paper>
    );
}
