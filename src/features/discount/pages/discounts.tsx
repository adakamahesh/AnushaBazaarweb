import { useState, useRef } from "react";

interface MediaItem {
  id: string;
  url: string;
  type: "image" | "video";
}

interface Discount {
  id: string;
  name: string;
  product: string;
  category: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  discountType: "flat" | "percentage";
  discountAmount: number;
  minimumAmount: number;
  maximumAmount: number;
  status: boolean;
  images: MediaItem[];
  videos: MediaItem[];
}

const DiscountPage = () => {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [viewMedia, setViewMedia] = useState<Discount | null>(null);
  const [editData, setEditData] = useState<Discount | null>(null);
  const [search, setSearch] = useState("");

  const endTimeRef = useRef<HTMLInputElement>(null);

  const emptyForm: Discount = {
    id: "",
    name: "",
    product: "",
    category: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    discountType: "flat",
    discountAmount: 0,
    minimumAmount: 0,
    maximumAmount: 0,
    status: true,
    images: [],
    videos: [],
  };

  const [form, setForm] = useState<Discount>(emptyForm);

  /* ================= SAVE ================= */
  const handleSave = () => {
    if (!form.name || !form.product || !form.category) {
      alert("Please fill required fields");
      return;
    }

    if (editData) {
      setDiscounts((prev) =>
        prev.map((d) => (d.id === editData.id ? form : d))
      );
    } else {
      setDiscounts([
        ...discounts,
        { ...form, id: Date.now().toString() },
      ]);
    }

    setShowModal(false);
    setEditData(null);
    setForm(emptyForm);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Are you sure you want to delete?")) return;
    setDiscounts(discounts.filter((d) => d.id !== id));
  };

  const handleEdit = (data: Discount) => {
    setEditData(data);
    setForm(data);
    setShowModal(true);
  };

  const toggleStatus = (id: string) => {
    setDiscounts((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: !d.status } : d
      )
    );
  };

  const handleReset = () => setForm(emptyForm);

  /* ================= MEDIA ================= */

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      id: Date.now().toString() + Math.random(),
      url: URL.createObjectURL(file),
      type: "image" as const,
    }));
    setForm({ ...form, images: [...form.images, ...newImages] });
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    const newVideos = files.map((file) => ({
      id: Date.now().toString() + Math.random(),
      url: URL.createObjectURL(file),
      type: "video" as const,
    }));
    setForm({ ...form, videos: [...form.videos, ...newVideos] });
  };

  const removeImage = (id: string) =>
    setForm({
      ...form,
      images: form.images.filter((img) => img.id !== id),
    });

  const removeVideo = (id: string) =>
    setForm({
      ...form,
      videos: form.videos.filter((vid) => vid.id !== id),
    });

  /* ================= SEARCH ================= */

  const filtered = discounts.filter((d) =>
    `${d.name} ${d.product} ${d.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <input
          type="text"
          placeholder="Search discounts..."
          className="px-4 py-2 border rounded-lg shadow-sm w-72"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
        >
          + Add Discount
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-sm">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Product</th>
              <th className="p-4 text-left">Category</th>
              <th className="p-4 text-left">Type</th>
              <th className="p-4 text-left">Amount</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Media</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((d) => (
              <tr key={d.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{d.name}</td>
                <td className="p-4">{d.product}</td>
                <td className="p-4">{d.category}</td>
                <td className="p-4">
                  {d.discountType === "flat"
                    ? "Flat Amount"
                    : "Percentage %"}
                </td>
                <td className="p-4">{d.discountAmount}</td>

                <td className="p-4">
                  <button
                    onClick={() => toggleStatus(d.id)}
                    className={`w-12 h-6 rounded-full relative ${d.status ? "bg-green-500" : "bg-gray-300"
                      }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full ${d.status ? "left-7" : "left-1"
                        }`}
                    />
                  </button>
                </td>

                <td className="p-4">
                  <button
                    onClick={() => setViewMedia(d)}
                    className="text-indigo-600 underline"
                  >
                    View
                  </button>
                </td>

                <td className="p-4 space-x-2">
                  <button
                    onClick={() => handleEdit(d)}
                    className="bg-yellow-400 px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(d.id)}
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

      {/* ================= ADD / EDIT MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <div className="modal-card w-full max-w-6xl max-h-[92vh] overflow-y-auto">

            {/* HEADER */}
            <div className="flex justify-between items-center border-b pb-5 mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">
                  {editData ? "Edit Discount" : "Add New Discount"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Configure discount rules and media assets
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-800 text-xl transition"
              >
                ✕
              </button>
            </div>

            {/* MAIN FORM GRID */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Discount Name
                </label>
                <input
                  className="input-style"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Product
                </label>
                <select
                  className="input-style"
                  value={form.product}
                  onChange={(e) =>
                    setForm({ ...form, product: e.target.value })
                  }
                >
                  <option value="">Select Product</option>
                  <option>Pizza</option>
                  <option>Burger</option>
                  <option>Cold Drink</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Category
                </label>
                <select
                  className="input-style"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  <option value="">Select Category</option>
                  <option>Beverages</option>
                  <option>Breakfast</option>
                  <option>Meat</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Discount Type
                </label>
                <select
                  className="input-style"
                  value={form.discountType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      discountType:
                        e.target.value as "flat" | "percentage",
                    })
                  }
                >
                  <option value="flat">Flat Amount</option>
                  <option value="percentage">Percentage %</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  className="input-style"
                  value={form.startDate}
                  onChange={(e) =>
                    setForm({ ...form, startDate: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  className="input-style"
                  value={form.endDate}
                  onChange={(e) =>
                    setForm({ ...form, endDate: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Start Time
                </label>
                <input
                  type="time"
                  className="input-style"
                  value={form.startTime}
                  onChange={(e) => {
                    setForm({ ...form, startTime: e.target.value });
                    setTimeout(() => {
                      endTimeRef.current?.focus();
                    }, 200);
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  End Time
                </label>
                <input
                  ref={endTimeRef}
                  type="time"
                  className="input-style"
                  value={form.endTime}
                  onChange={(e) =>
                    setForm({ ...form, endTime: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Discount Amount
                </label>
                <input
                  type="number"
                  className="input-style"
                  value={form.discountAmount}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      discountAmount: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Minimum Amount
                </label>
                <input
                  type="number"
                  className="input-style"
                  value={form.minimumAmount}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      minimumAmount: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Maximum Amount
                </label>
                <input
                  type="number"
                  className="input-style"
                  value={form.maximumAmount}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      maximumAmount: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            {/* IMAGE SECTION */}
            <div className="mt-10">
              <h3 className="section-title">Images</h3>

              <div className="border-2 border-dashed border-gray-300 hover:border-indigo-500 transition p-6 rounded-xl bg-gray-50 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </div>

              {/* PREVIEW GRID */}
              {form.images.length > 0 && (
                <div className="grid grid-cols-4 gap-4 mt-6">
                  {form.images.map((img) => (
                    <div
                      key={img.id}
                      className="relative group rounded-xl overflow-hidden shadow-md border"
                    >
                      <img
                        src={img.url}
                        alt="preview"
                        className="w-full h-28 object-cover"
                      />

                      {/* REMOVE BUTTON */}
                      <button
                        onClick={() => removeImage(img.id)}
                        className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* VIDEO SECTION */}
            <div className="mt-10">
              <h3 className="section-title">Videos</h3>

              <div className="border-2 border-dashed border-gray-300 hover:border-indigo-500 transition p-6 rounded-xl bg-gray-50 text-center">
                <input
                  type="file"
                  multiple
                  accept="video/*"
                  onChange={handleVideoUpload}
                />
              </div>

              {/* PREVIEW GRID */}
              {form.videos.length > 0 && (
                <div className="grid grid-cols-3 gap-6 mt-6">
                  {form.videos.map((vid) => (
                    <div
                      key={vid.id}
                      className="relative group rounded-xl overflow-hidden shadow-md border"
                    >
                      <video
                        src={vid.url}
                        controls
                        className="w-full h-36 object-cover"
                      />

                      {/* REMOVE BUTTON */}
                      <button
                        onClick={() => removeVideo(vid.id)}
                        className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FOOTER BUTTONS */}
            <div className="flex justify-end gap-4 mt-10 pt-6 border-t">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition"
              >
                Reset
              </button>

              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition"
              >
                Save Discount
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= MEDIA VIEW ================= */}
      {viewMedia && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[500px]">
            <h3 className="font-bold mb-4">Media Preview</h3>

            <div className="flex gap-4 flex-wrap">
              {viewMedia.images.map((img) => (
                <img key={img.id} src={img.url} className="w-28 h-28 rounded-lg shadow" />
              ))}
              {viewMedia.videos.map((vid) => (
                <video key={vid.id} src={vid.url} controls className="w-28 h-28 rounded-lg shadow" />
              ))}
            </div>

            <button
              onClick={() => setViewMedia(null)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiscountPage;