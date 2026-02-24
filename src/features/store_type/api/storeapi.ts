const API_BASE_URL = 'http://localhost:8080/api/stores';

export interface Store {
  id: number;
  name: string;
  label: string;
  displayOrder: number;
  active: boolean;
  imageUrl: string;
}

export interface StoreRequest {
  name: string;
  label: string;
  displayOrder: number;
  active: boolean;
}

// Get all stores with optional search and pagination (sort is optional)
export const fetchStores = async (
  name?: string,
  page = 0,
  size = 10,
  sort?: string // now optional
): Promise<{ content: Store[]; totalPages: number; totalElements: number }> => {
  const params = new URLSearchParams();
  if (name) params.append('name', name);
  params.append('page', page.toString());
  params.append('size', size.toString());
  if (sort) params.append('sort', sort); // only send if provided

  const res = await fetch(`${API_BASE_URL}?${params}`);
  if (!res.ok) {
    // Try to get error message from response body
    const errorText = await res.text();
    throw new Error(errorText || 'Failed to fetch stores');
  }
  return res.json();
};

// Get store by ID
export const fetchStoreById = async (id: number): Promise<Store> => {
  const res = await fetch(`${API_BASE_URL}/${id}`);
  if (!res.ok) throw new Error('Store not found');
  return res.json();
};

// Auto‑suggest (returns array of stores)
export const suggestStores = async (query: string): Promise<Store[]> => {
  const res = await fetch(`${API_BASE_URL}/suggest?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Failed to suggest stores');
  return res.json();
};

// Create store with image (multipart/form-data)
export const createStore = async (storeData: StoreRequest, imageFile: File): Promise<Store> => {
  const formData = new FormData();
  formData.append('store', new Blob([JSON.stringify(storeData)], { type: 'application/json' }));
  formData.append('image', imageFile);

  const res = await fetch(API_BASE_URL, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || 'Failed to create store');
  }
  return res.json();
};

// Update store (image optional)
export const updateStore = async (id: number, storeData: StoreRequest, imageFile?: File): Promise<Store> => {
  const formData = new FormData();
  formData.append('store', new Blob([JSON.stringify(storeData)], { type: 'application/json' }));
  if (imageFile) formData.append('image', imageFile);

  const res = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    body: formData,
  });
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || 'Failed to update store');
  }
  return res.json();
};

// Delete store
export const deleteStore = async (id: number): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete store');
};