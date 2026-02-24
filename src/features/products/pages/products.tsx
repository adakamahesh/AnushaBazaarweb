import { useState } from "react";

type Product = {
    id: number;
    name: string;
    description: string;
    category: string;
    subCategory: string;
    unit: string;
    capacity: number;
    maxOrder: number;
    minOrder: number;
    weight: number;
    sellingPrice: number;
    stock: number;
    status: boolean;
    images: string[];
    videos: string[];
};

const categories: Record<string, string[]> = {
    Grocery: ["Rice", "Wheat", "Oil"],
    Vegetables: ["Leafy", "Root", "Fresh"],
    Fruits: ["Citrus", "Tropical", "Seasonal"],
    Dairy: ["Milk", "Butter", "Cheese"],
};

export default function AdminProductManagement() {
    const [viewMode, setViewMode] =
        useState<"list" | "add" | "edit">("list");

    const [products, setProducts] = useState<Product[]>([]);
    const [selected, setSelected] = useState<Product | null>(null);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 5;

    const initialForm = {
        name: "",
        description: "",
        category: "",
        subCategory: "",
        unit: "Kg",
        capacity: 1,
        maxOrder: 1,
        minOrder: 1,
        weight: 0,
        sellingPrice: 0,
        stock: 0,
        status: true,
        images: [] as string[],
        videos: [] as string[],
    };

    const [form, setForm] = useState<Omit<Product, "id">>(initialForm);

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) {
        const target = e.target as HTMLInputElement;

        setForm((prev) => ({
            ...prev,
            [target.name]:
                target.type === "checkbox"
                    ? target.checked
                    : target.type === "number"
                        ? Number(target.value)
                        : target.value,
        }));
    }

    function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        if (!e.target.files) return;
        const urls = Array.from(e.target.files).map((file) =>
            URL.createObjectURL(file)
        );
        setForm((prev) => ({
            ...prev,
            images: [...prev.images, ...urls],
        }));
    }

    function removeImage(index: number) {
        setForm((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index),
        }));
    }

    function handleVideoUpload(e: React.ChangeEvent<HTMLInputElement>) {
        if (!e.target.files) return;
        const urls = Array.from(e.target.files).map((file) =>
            URL.createObjectURL(file)
        );
        setForm((prev) => ({
            ...prev,
            videos: [...prev.videos, ...urls],
        }));
    }

    function removeVideo(index: number) {
        setForm((prev) => ({
            ...prev,
            videos: prev.videos.filter((_, i) => i !== index),
        }));
    }

    function handleSubmit() {
        if (!form.name || !form.category) return;

        if (viewMode === "edit" && selected) {
            setProducts((prev) =>
                prev.map((p) =>
                    p.id === selected.id ? { ...form, id: selected.id } : p
                )
            );
        } else {
            setProducts((prev) => [...prev, { ...form, id: Date.now() }]);
        }

        setForm(initialForm);
        setSelected(null);
        setViewMode("list");
    }

    function handleEdit(product: Product) {
        setSelected(product);
        setForm(product);
        setViewMode("edit");
    }

    function handleDelete(id: number) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
    }

    function toggleStatus(id: number) {
        setProducts((prev) =>
            prev.map((p) =>
                p.id === id ? { ...p, status: !p.status } : p
            )
        );
    }

    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    const indexOfLast = currentPage * productsPerPage;
    const indexOfFirst = indexOfLast - productsPerPage;
    const currentProducts = filtered.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(filtered.length / productsPerPage);

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">
                    Product Management
                </h1>

                <div className="flex gap-3">
                    <input
                        placeholder="Search product..."
                        className="border px-4 py-2 rounded-lg shadow-sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <button
                        onClick={() => {
                            setForm(initialForm);
                            setSelected(null);
                            setViewMode("add");
                        }}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700"
                    >
                        + Add Product
                    </button>
                </div>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-2xl shadow overflow-hidden">
                <table className="w-full text-sm text-center">
                    <thead className="bg-indigo-100 text-indigo-700">
                        <tr>
                            <th className="p-3">SL</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentProducts.map((p, index) => (
                            <tr key={p.id} className="border-t hover:bg-gray-50">
                                <td className="p-3">{indexOfFirst + index + 1}</td>
                                <td>
                                    {p.images[0] && (
                                        <img
                                            src={p.images[0]}
                                            className="w-12 h-12 object-cover rounded mx-auto"
                                        />
                                    )}
                                </td>
                                <td className="font-medium">{p.name}</td>
                                <td>{p.category}</td>
                                <td>₹{p.sellingPrice}</td>
                                <td>
                                    <button
                                        onClick={() => toggleStatus(p.id)}
                                        className={`px-3 py-1 rounded-full text-xs ${p.status
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-600"
                                            }`}
                                    >
                                        {p.status ? "Active" : "Inactive"}
                                    </button>
                                </td>
                                <td className="space-x-2">
                                    <button
                                        onClick={() => handleEdit(p)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(p.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="flex justify-center mt-4 gap-2">
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`px-3 py-1 rounded ${currentPage === i + 1
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-300"
                            }`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            {/* ================= POPUP FORM ================= */}
            {viewMode !== "list" && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-start justify-center pt-[6%] z-50 overflow-auto">

                    <div className="bg-white w-[1000px] rounded-2xl shadow-2xl p-10 relative animate-fadeIn">

                        <button
                            onClick={() => setViewMode("list")}
                            className="absolute right-5 top-5 text-gray-500 text-lg"
                        >
                            ✕
                        </button>

                        <h1 className="text-2xl font-bold mb-8">
                            {viewMode === "edit" ? "Edit Product" : "Add Product"}
                        </h1>

                        {/* ================= BASIC INFO ================= */}
                        <div className="grid grid-cols-2 gap-6">

                            <div className="col-span-2">
                                <label className="font-semibold">Product Name *</label>
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-xl mt-1 focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>

                            <div className="col-span-2">
                                <label className="font-semibold">Product Description</label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-xl mt-1 focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>

                            <div>
                                <label>Category *</label>
                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-xl mt-1"
                                >
                                    <option value="">Select Category</option>
                                    {Object.keys(categories).map((cat) => (
                                        <option key={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Sub Category</label>
                                <select
                                    name="subCategory"
                                    value={form.subCategory}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-xl mt-1"
                                >
                                    <option value="">Select SubCategory</option>
                                    {form.category &&
                                        categories[form.category].map((sub) => (
                                            <option key={sub}>{sub}</option>
                                        ))}
                                </select>
                            </div>

                            <div>
                                <label>Selling Price</label>
                                <input
                                    type="number"
                                    name="sellingPrice"
                                    value={form.sellingPrice}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-xl mt-1"
                                />
                            </div>

                            <div>
                                <label>Stock</label>
                                <input
                                    type="number"
                                    name="stock"
                                    value={form.stock}
                                    onChange={handleChange}
                                    className="w-full border p-3 rounded-xl mt-1"
                                />
                            </div>

                        </div>

                        {/* ================= IMAGE SECTION ================= */}
                        <div className="mt-10 bg-indigo-50 p-6 rounded-2xl border border-indigo-200">
                            <h3 className="text-lg font-semibold text-indigo-700 mb-4">
                                📷 Upload Product Images
                            </h3>

                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="block"
                            />

                            <div className="flex gap-4 mt-5 flex-wrap">
                                {form.images.map((img, i) => (
                                    <div key={i} className="relative group">
                                        <img
                                            src={img}
                                            className="w-28 h-28 object-cover rounded-xl border shadow"
                                        />
                                        <button
                                            onClick={() => removeImage(i)}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                                        >
                                            X
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ================= VIDEO SECTION ================= */}
                        <div className="mt-8 bg-green-50 p-6 rounded-2xl border border-green-200">
                            <h3 className="text-lg font-semibold text-green-700 mb-4">
                                🎥 Upload Product Videos
                            </h3>

                            <input
                                type="file"
                                multiple
                                accept="video/*"
                                onChange={handleVideoUpload}
                            />

                            <div className="flex gap-4 mt-5 flex-wrap">
                                {form.videos.map((vid, i) => (
                                    <div key={i} className="relative group">
                                        <video
                                            src={vid}
                                            controls
                                            className="w-40 rounded-xl border shadow"
                                        />
                                        <button
                                            onClick={() => removeVideo(i)}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                                        >
                                            X
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ================= BUTTONS ================= */}
                        <div className="flex justify-end gap-4 mt-10">
                            <button
                                onClick={() => setViewMode("list")}
                                className="px-6 py-2 bg-gray-300 rounded-xl"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="px-8 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
                            >
                                {viewMode === "edit" ? "Update Product" : "Submit Product"}
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    )
}