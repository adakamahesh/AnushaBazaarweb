import { useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogTitle,
    DialogContent,
    TextField,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Chip,
    IconButton,
    InputAdornment,
    RadioGroup,
    FormControlLabel,
    Radio,
    FormLabel,
} from "@mui/material";
import { Add, Search, Edit, Delete } from "@mui/icons-material";

/* ================= TYPES ================= */

interface CategoryItem {
    id: string;
    name: string;
    active: boolean;
    storeName: string;
    displayOrder: number;
    mediaType: "image" | "video" | "none";
    mediaSource: "gallery" | "upload" | "device" | "none";
    media: File | null;
    mediaUrl?: string;
}

/* ================= FORM ================= */

interface CategoryItemFormProps {
    onSubmit: (item: CategoryItem) => void;
    onCancel: () => void;
    initialData?: CategoryItem;
}

function CategoryItemForm({
    onSubmit,
    onCancel,
    initialData,
}: CategoryItemFormProps) {
    const [formData, setFormData] = useState<CategoryItem>(
        initialData || {
            id: Date.now().toString(),
            name: "",
            active: true,
            storeName: "",
            displayOrder: 0,
            mediaType: "none",
            mediaSource: "none",
            media: null,
        }
    );

    const [mediaPreview, setMediaPreview] = useState<string | null>(
        initialData?.mediaUrl || null
    );

    const handleChange = (field: string, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        handleChange("media", file);

        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target?.result as string;
            setMediaPreview(result);
            handleChange("mediaUrl", result);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = () => {
        if (!formData.name.trim()) {
            alert("Please enter category name");
            return;
        }
        onSubmit(formData);
    };

    return (
        <Box sx={{ mt: 2 }}>
            <TextField
                fullWidth
                label="Category Name"
                margin="normal"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
            />

            <TextField
                fullWidth
                label="Store Name"
                margin="normal"
                value={formData.storeName}
                onChange={(e) => handleChange("storeName", e.target.value)}
            />

            <TextField
                fullWidth
                type="number"
                label="Display Order"
                margin="normal"
                value={formData.displayOrder}
                onChange={(e) =>
                    handleChange("displayOrder", Number(e.target.value))
                }
            />

            <FormLabel sx={{ mt: 2 }}>Active</FormLabel>
            <RadioGroup
                row
                value={formData.active ? "yes" : "no"}
                onChange={(e) => handleChange("active", e.target.value === "yes")}
            >
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
            </RadioGroup>

            <FormLabel sx={{ mt: 2 }}>Media Type</FormLabel>
            <RadioGroup
                row
                value={formData.mediaType}
                onChange={(e) =>
                    handleChange("mediaType", e.target.value)
                }
            >
                <FormControlLabel value="none" control={<Radio />} label="None" />
                <FormControlLabel value="image" control={<Radio />} label="Image" />
                <FormControlLabel value="video" control={<Radio />} label="Video" />
            </RadioGroup>

            {formData.mediaType !== "none" && (
                <>
                    <FormLabel sx={{ mt: 2 }}>Media Source</FormLabel>
                    <RadioGroup
                        row
                        value={formData.mediaSource}
                        onChange={(e) =>
                            handleChange("mediaSource", e.target.value)
                        }
                    >
                        <FormControlLabel value="gallery" control={<Radio />} label="Gallery" />
                        <FormControlLabel value="upload" control={<Radio />} label="Upload" />
                        <FormControlLabel value="device" control={<Radio />} label="Device" />
                    </RadioGroup>
                </>
            )}

            {formData.mediaType !== "none" &&
                formData.mediaSource !== "gallery" && (
                    <Box sx={{ mt: 2 }}>
                        <Button
                            variant="outlined"
                            component="label"
                            sx={{ borderRadius: 2 }}
                        >
                            Upload {formData.mediaType}
                            <input
                                hidden
                                type="file"
                                accept={
                                    formData.mediaType === "image"
                                        ? "image/*"
                                        : "video/*"
                                }
                                onChange={handleFileChange}
                            />
                        </Button>

                        {mediaPreview && (
                            <Box sx={{ mt: 2 }}>
                                {formData.mediaType === "image" ? (
                                    <img
                                        src={mediaPreview}
                                        width={120}
                                        style={{ borderRadius: 10 }}
                                    />
                                ) : (
                                    <video
                                        src={mediaPreview}
                                        width={150}
                                        controls
                                        style={{ borderRadius: 10 }}
                                    />
                                )}
                            </Box>
                        )}
                    </Box>
                )}

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
                <Button onClick={onCancel}>Cancel</Button>
                <Button variant="contained" onClick={handleSubmit}>
                    Save
                </Button>
            </Box>
        </Box>
    );
}

/* ================= MAIN COMPONENT ================= */

function Category() {
    const [categories, setCategories] = useState<CategoryItem[]>([
        {
            id: "1",
            name: "Milk",
            active: true,
            storeName: "Tech Store",
            displayOrder: 0,
            mediaType: "image",
            mediaSource: "gallery",
            media: null,
            mediaUrl:
                "https://via.placeholder.com/100x100?text=Category",
        },
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] =
        useState<CategoryItem | null>(null);

    const filteredCategories = categories.filter(
        (cat) =>
            cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cat.storeName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmitForm = (item: CategoryItem) => {
        if (editingItem) {
            setCategories((prev) =>
                prev.map((c) => (c.id === item.id ? item : c))
            );
        } else {
            setCategories((prev) => [...prev, item]);
        }
        setShowForm(false);
        setEditingItem(null);
    };

    const handleDelete = (id: string) => {
        if (confirm("Delete category?")) {
            setCategories((prev) =>
                prev.filter((c) => c.id !== id)
            );
        }
    };

    return (
        <Box
            sx={{
                p: 4,
                minHeight: "100vh",
                background: "linear-gradient(to right, #f8fafc, #eef2f7)",
            }}
        >
            {/* HEADER */}
            <Card sx={{ p: 3, mb: 4, borderRadius: 3 }}>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 2,
                    }}
                >
                    <Typography variant="h5" fontWeight={700}>
                        Category Management
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2 }}>
                        <TextField
                            size="small"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search fontSize="small" />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            variant="contained"
                            startIcon={<Add />}
                            onClick={() => {
                                setEditingItem(null);
                                setShowForm(true);
                            }}
                        >
                            Add Category
                        </Button>
                    </Box>
                </Box>
            </Card>

            {/* TABLE */}
            <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ background: "#f1f5f9" }}>
                                <TableCell>S.No</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Store</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Media</TableCell>
                                <TableCell>Action</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {filteredCategories.map((item, index) => (
                                <TableRow key={item.id} hover>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>{item.storeName}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={item.active ? "Active" : "Inactive"}
                                            color={
                                                item.active ? "success" : "error"
                                            }
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {item.mediaUrl ? (
                                            item.mediaType === "image" ? (
                                                <img
                                                    src={item.mediaUrl}
                                                    width={50}
                                                    style={{ borderRadius: 6 }}
                                                />
                                            ) : (
                                                <video
                                                    src={item.mediaUrl}
                                                    width={60}
                                                    controls
                                                />
                                            )
                                        ) : (
                                            "-"
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <IconButton
                                            color="primary"
                                            onClick={() => {
                                                setEditingItem(item);
                                                setShowForm(true);
                                            }}
                                        >
                                            <Edit />
                                        </IconButton>

                                        <IconButton
                                            color="error"
                                            onClick={() =>
                                                handleDelete(item.id)
                                            }
                                        >
                                            <Delete />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* POPUP */}
            <Dialog
                open={showForm}
                onClose={() => setShowForm(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>
                    {editingItem ? "Edit Category" : "Add Category"}
                </DialogTitle>
                <DialogContent>
                    <CategoryItemForm
                        onSubmit={handleSubmitForm}
                        onCancel={() => setShowForm(false)}
                        initialData={editingItem || undefined}
                    />
                </DialogContent>
            </Dialog>
        </Box>
    );
}

export default Category; 