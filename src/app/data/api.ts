import { projectId, publicAnonKey } from "/utils/supabase/info";

const BASE = `https://${projectId}.supabase.co/functions/v1/make-server-ba60542a`;

async function request(path: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };
  if (!headers["Authorization"]) {
    headers["Authorization"] = `Bearer ${publicAnonKey}`;
  }

  // Retry transient network failures ("Failed to fetch") on safe GET requests
  const isGet = !options.method || options.method === "GET";
  let res: Response | undefined;
  for (let attempt = 0; attempt < (isGet ? 3 : 1); attempt++) {
    try {
      res = await fetch(`${BASE}${path}`, { ...options, headers });
      break;
    } catch (err) {
      if (attempt === (isGet ? 2 : 0)) throw err;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  if (!res) throw new Error("Network error");
  const text = await res.text();
  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    // Non-JSON body (e.g. "404 page not found" when the route isn't deployed yet)
    data = { error: res.ok ? "Respuesta invalida del servidor" : `Error ${res.status}: ${text.slice(0, 100)}` };
    if (res.ok) throw new Error(data.error);
  }

  if (!res.ok) {
    console.error(`API error ${res.status} on ${path}:`, data);
    throw new Error(data.error || `Error ${res.status}`);
  }
  return data;
}

// --- Public ---
export async function getAnimals() {
  const data = await request("/animals");
  return data.animals || [];
}

export async function getAnimal(id: string) {
  const data = await request(`/animals/${id}`);
  return data.animal;
}

export async function submitAnimal(submission: any) {
  return request("/submissions", {
    method: "POST",
    body: JSON.stringify(submission),
  });
}

// --- Adoption Inquiry (public, protects rescuer contact) ---
export async function submitInquiry(inquiry: {
  animalId: string;
  animalNombre: string;
  nombre: string;
  email: string;
  telefono: string;
  tipoDocumento: string;
  numeroDocumento: string;
  departamento: string;
  provincia: string;
  distrito: string;
  linkedin: string;
  facebook: string;
  instagram: string;
  vivienda: string;
  otrasMascotas: string;
  experiencia: string;
  mensaje: string;
  seguimiento: boolean;
}) {
  return request("/inquiries", {
    method: "POST",
    body: JSON.stringify(inquiry),
  });
}

// --- Image Upload ---
// WhatsApp skips link-preview images above ~300KB, so downscale before upload.
export async function compressImage(file: File, maxSide = 1200, quality = 0.8): Promise<File> {
  try {
    if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(bmp, 0, 0, w, h);
    let q = quality;
    let blob: Blob | null = null;
    for (let i = 0; i < 4; i++) {
      blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", q));
      if (blob && blob.size <= 280 * 1024) break;
      q -= 0.15;
    }
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export async function uploadImage(original: File): Promise<string> {
  const file = await compressImage(original);
  const formData = new FormData();
  formData.append("file", file);

  const headers: Record<string, string> = {
    Authorization: `Bearer ${publicAnonKey}`,
  };
  // Don't set Content-Type — browser sets it with boundary for FormData
  const res = await fetch(`${BASE}/upload-image`, {
    method: "POST",
    headers,
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Error ${res.status}`);
  }
  return data.url;
}

// --- Admin ---
function adminHeaders(password: string) {
  return { "X-Admin-Password": password };
}

export async function adminGetSubmissions(password: string) {
  const data = await request("/admin/submissions", {
    headers: adminHeaders(password),
  });
  return data.submissions || [];
}

export async function adminGetAnimals(password: string) {
  const data = await request("/admin/animals", {
    headers: adminHeaders(password),
  });
  return data.animals || [];
}

export async function adminGetInquiries(password: string) {
  const data = await request("/admin/inquiries", {
    headers: adminHeaders(password),
  });
  return data.inquiries || [];
}

export async function adminDeleteInquiry(password: string, id: string) {
  return request(`/admin/inquiries/${id}`, {
    method: "DELETE",
    headers: adminHeaders(password),
  });
}

export async function adminSeed(password: string) {
  return request("/admin/seed", {
    method: "POST",
    headers: adminHeaders(password),
  });
}

export async function adminSeedPending(password: string) {
  return request("/admin/seed-pending", {
    method: "POST",
    headers: adminHeaders(password),
  });
}

export async function adminApprove(password: string, id: string, rescuerId?: string) {
  return request(`/admin/approve/${id}`, {
    method: "POST",
    headers: { ...adminHeaders(password), "Content-Type": "application/json" },
    body: JSON.stringify({ rescuerId: rescuerId || "" }),
  });
}

export async function adminReject(password: string, id: string) {
  return request(`/admin/reject/${id}`, {
    method: "POST",
    headers: adminHeaders(password),
  });
}

export async function adminDeleteAnimal(password: string, id: string) {
  return request(`/admin/animals/${id}`, {
    method: "DELETE",
    headers: adminHeaders(password),
  });
}

export async function adminToggleAdopted(password: string, id: string) {
  return request(`/admin/animals/${id}/toggle-adopted`, {
    method: "POST",
    headers: adminHeaders(password),
  });
}

export async function adminUpdateSubmission(password: string, id: string, updates: Record<string, any>) {
  return request(`/admin/submissions/${id}`, {
    method: "PUT",
    headers: adminHeaders(password),
    body: JSON.stringify(updates),
  });
}

export async function adminUpdateAnimal(password: string, id: string, updates: Record<string, any>) {
  return request(`/admin/animals/${id}`, {
    method: "PUT",
    headers: adminHeaders(password),
    body: JSON.stringify(updates),
  });
}

export async function adminGetSeguimientos(password: string) {
  const data = await request("/admin/seguimientos", {
    headers: adminHeaders(password),
  });
  return data.seguimientos || [];
}

export async function adminAddSeguimientoNote(password: string, id: string, texto: string) {
  return request(`/admin/seguimientos/${id}/notes`, {
    method: "POST",
    headers: adminHeaders(password),
    body: JSON.stringify({ texto }),
  });
}

// --- Rescuer Profiles (public) ---
export async function getRescuers() {
  const data = await request("/rescuers");
  return data.rescuers || [];
}

export async function getRescuer(id: string) {
  const data = await request(`/rescuers/${id}`);
  return data.rescuer;
}

// --- Rescuer Profiles (admin) ---
export async function adminGetRescuers(password: string) {
  const data = await request("/rescuers", {
    headers: adminHeaders(password),
  });
  return data.rescuers || [];
}

export async function adminCreateRescuer(password: string, rescuer: Record<string, any>) {
  return request("/admin/rescuers", {
    method: "POST",
    headers: adminHeaders(password),
    body: JSON.stringify(rescuer),
  });
}

export async function adminUpdateRescuer(password: string, id: string, updates: Record<string, any>) {
  return request(`/admin/rescuers/${id}`, {
    method: "PUT",
    headers: adminHeaders(password),
    body: JSON.stringify(updates),
  });
}

export async function adminDeleteRescuer(password: string, id: string) {
  return request(`/admin/rescuers/${id}`, {
    method: "DELETE",
    headers: adminHeaders(password),
  });
}

export async function adminSeedRescuers(password: string) {
  return request("/admin/rescuers/seed", {
    method: "POST",
    headers: adminHeaders(password),
  });
}
// --- Dog Trainers ---
export async function getTrainers() {
  const data = await request("/trainers");
  return data.trainers || [];
}

export async function submitTrainerApplication(application: Record<string, string>) {
  return request("/trainer-applications", {
    method: "POST",
    body: JSON.stringify(application),
  });
}

export async function adminGetTrainers(password: string) {
  const data = await request("/admin/trainers", { headers: adminHeaders(password) });
  return data.trainers || [];
}

export async function adminGetTrainerApplications(password: string) {
  const data = await request("/admin/trainer-applications", { headers: adminHeaders(password) });
  return data.applications || [];
}

export async function adminCreateTrainer(password: string, trainer: Record<string, any>) {
  return request("/admin/trainers", {
    method: "POST",
    headers: adminHeaders(password),
    body: JSON.stringify(trainer),
  });
}

export async function adminUpdateTrainer(password: string, id: string, updates: Record<string, any>) {
  return request(`/admin/trainers/${id}`, {
    method: "PUT",
    headers: adminHeaders(password),
    body: JSON.stringify(updates),
  });
}

export async function adminDeleteTrainer(password: string, id: string) {
  return request(`/admin/trainers/${id}`, { method: "DELETE", headers: adminHeaders(password) });
}

export async function adminApproveTrainerApplication(password: string, id: string) {
  return request(`/admin/trainer-applications/${id}/approve`, {
    method: "POST",
    headers: adminHeaders(password),
  });
}

export async function adminRejectTrainerApplication(password: string, id: string) {
  return request(`/admin/trainer-applications/${id}`, { method: "DELETE", headers: adminHeaders(password) });
}
