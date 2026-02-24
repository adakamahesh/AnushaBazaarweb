import { useState } from "react";

type Props = {
  initialData?: any;
  onSave: (data: any) => void;
  onClose: () => void;
};

export default function AddForm({ initialData, onSave, onClose }: Props) {
  const [activeTab, setActiveTab] = useState("general");

  const [form, setForm] = useState({
    name: initialData?.name || "",
    phone: initialData?.phone || "",
    email: "",
    address: initialData?.address || "",
    city: initialData?.city || "",
    pincode: initialData?.pincode || "",
    announcement: initialData?.announce || "",
    priceRange: initialData?.priceRange || "",
    rating: initialData?.rating || 0,
    deliveryCost: initialData?.deliveryCost || 0,
    packageCost: initialData?.packageCost || 0,
    active: initialData?.active ?? true,
    live: false,
    mockPrevent: false,
    instantDelivery: false,
    storeType: "",
    timing: "",
    razorpay: false,
    phonepe: false,
    wallet: false,
    cod: false,
    image: initialData?.image || undefined,
  });

  const handleChange = (key: string, value: any) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill required fields");
      return;
    }
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 overflow-y-auto">
      <div className="bg-white w-[1200px] rounded-xl shadow-2xl p-8 my-10 max-h-[95vh] overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">
            {initialData ? "Edit Store" : "Add Store"}
          </h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          {["general","payment","delivery","geo"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm ${
                activeTab === tab
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              {tab === "geo" ? "Geo-Fence" : tab}
            </button>
          ))}
        </div>

        {/* GENERAL TAB */}
        {activeTab === "general" && (
          <div className="grid grid-cols-2 gap-6">

            <input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Store Name *"
              className="border p-3 rounded-lg"
            />

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => handleChange("active", e.target.checked)}
              />
              Active
            </label>

            <input
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="Phone *"
              className="border p-3 rounded-lg"
            />

            <input
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Email"
              className="border p-3 rounded-lg"
            />

            <textarea
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Address *"
              className="border p-3 rounded-lg col-span-2"
            />

            <input
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="City"
              className="border p-3 rounded-lg"
            />

            <input
              value={form.pincode}
              onChange={(e) => handleChange("pincode", e.target.value)}
              placeholder="Pincode"
              className="border p-3 rounded-lg"
            />

            <input
              value={form.priceRange}
              onChange={(e) => handleChange("priceRange", e.target.value)}
              placeholder="Price Range"
              className="border p-3 rounded-lg"
            />

            <input
              type="number"
              value={form.rating}
              onChange={(e) => handleChange("rating", Number(e.target.value))}
              placeholder="Rating"
              className="border p-3 rounded-lg"
            />

            <textarea
              value={form.announcement}
              onChange={(e) => handleChange("announcement", e.target.value)}
              placeholder="Announcement"
              className="border p-3 rounded-lg col-span-2"
            />

            <input
              value={form.storeType}
              onChange={(e) => handleChange("storeType", e.target.value)}
              placeholder="Store Type"
              className="border p-3 rounded-lg"
            />

            <input
              value={form.timing}
              onChange={(e) => handleChange("timing", e.target.value)}
              placeholder="Timing"
              className="border p-3 rounded-lg"
            />

            {/* Upload */}
            <div className="col-span-2 border-2 border-dashed border-indigo-400 p-6 text-center rounded-lg">
              <input
                type="file"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file)
                    handleChange("image", URL.createObjectURL(file));
                }}
              />
            </div>

          </div>
        )}

        {/* PAYMENT TAB */}
        {activeTab === "payment" && (
          <div className="grid grid-cols-3 gap-6">
            {["razorpay","phonepe","wallet","cod"].map(method => (
              <label key={method} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  onChange={(e) => handleChange(method, e.target.checked)}
                />
                {method}
              </label>
            ))}
          </div>
        )}

        {/* DELIVERY TAB */}
        {activeTab === "delivery" && (
          <div className="grid grid-cols-2 gap-6">
            <input
              type="number"
              value={form.deliveryCost}
              onChange={(e) => handleChange("deliveryCost", Number(e.target.value))}
              placeholder="Delivery Cost"
              className="border p-3 rounded-lg"
            />

            <input
              type="number"
              value={form.packageCost}
              onChange={(e) => handleChange("packageCost", Number(e.target.value))}
              placeholder="Package Cost"
              className="border p-3 rounded-lg"
            />

            <label>
              <input
                type="checkbox"
                onChange={(e) => handleChange("instantDelivery", e.target.checked)}
              />
              Instant Delivery
            </label>

            <label>
              <input
                type="checkbox"
                onChange={(e) => handleChange("live", e.target.checked)}
              />
              Live
            </label>

            <label>
              <input
                type="checkbox"
                onChange={(e) => handleChange("mockPrevent", e.target.checked)}
              />
              Mock Prevent
            </label>
          </div>
        )}

        {/* MAP TAB */}
        {activeTab === "geo" && (
          <div className="h-[400px] bg-gray-200 rounded-lg flex items-center justify-center">
            Map Section Here
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          <button onClick={onClose} className="border px-6 py-2 rounded-lg">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
}