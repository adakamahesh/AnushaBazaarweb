import { useState } from "react";

type Props = {
  initialData?: any;
  onSave: (data: any) => void;
  onClose: () => void;
};

export default function AddStoreType({ initialData, onSave, onClose }: Props) {
  const [name, setName] = useState(initialData?.name || "");
  const [label, setLabel] = useState(initialData?.label || "");
  const [displayOrder, setDisplayOrder] = useState(
    initialData?.displayOrder || 1
  );
  const [active, setActive] = useState(
    initialData?.active ?? true
  );
  const [image, setImage] = useState<string | undefined>(
    initialData?.image
  );

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Name is required");
      return;
    }

    onSave({
      name,
      label,
      displayOrder,
      active,
      image,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-[650px] p-8">

        <h2 className="text-2xl font-semibold mb-6">
          {initialData ? "Edit Store Type" : "Add Store Type"}
        </h2>

        <div className="grid grid-cols-2 gap-6 mb-6">

          <input
            placeholder="Name*"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            placeholder="Label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="border rounded-lg p-3"
          />

          <input
            type="number"
            value={displayOrder}
            onChange={(e) =>
              setDisplayOrder(Number(e.target.value))
            }
            className="border rounded-lg p-3"
          />

          <div className="flex items-center justify-between">
            <span>Active</span>
            <button
              onClick={() => setActive(!active)}
              className={`w-14 h-7 flex items-center rounded-full p-1 transition ${
                active ? "bg-indigo-600" : "bg-gray-300"
              }`}
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                  active ? "translate-x-7" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Upload Section */}
        <label className="block border-2 border-dashed border-indigo-400 rounded-xl p-8 text-center cursor-pointer hover:bg-indigo-50 transition mb-4">
          <input
            type="file"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setImage(URL.createObjectURL(file));
            }}
          />
          <p className="text-indigo-600 font-medium">
            Click to Upload Image
          </p>
        </label>

        {image && (
          <img
            src={image}
            className="w-24 h-24 object-cover rounded-lg border mb-6"
          />
        )}

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
}
