"use server";

import { cookies } from "next/headers";
import { supabase } from "@/lib/supabase";

const ADMIN_COOKIE_NAME = "andika_admin_session";
const STORAGE_BUCKET = "portfolio-media";

export async function checkAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === "authenticated";
}

export async function logoutAdminAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

export async function verifyAdminPassword(formData: FormData): Promise<{
  success: boolean;
  message: string;
}> {
  const inputPassword = String(formData.get("password") || "").trim();
  const expectedPassword = process.env.ADMIN_PASSWORD || "andika2026";

  if (!inputPassword) {
    return { success: false, message: "Password tidak boleh kosong." };
  }

  if (inputPassword !== expectedPassword) {
    return {
      success: false,
      message:
        "Password salah. Silakan cek variabel ADMIN_PASSWORD di .env.local.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 6,
  });

  return {
    success: true,
    message: "Autentikasi berhasil. Sesi tersimpan di HTTP-only cookie.",
  };
}

/**
 * Helper upload file gambar ke Supabase Storage bucket `portfolio-media`.
 */
async function uploadFileIfPresent(
  file: FormDataEntryValue | null,
  folder: string
): Promise<{ url?: string; error?: string }> {
  if (!file || !(file instanceof File) || file.size === 0) {
    return {};
  }

  if (!supabase) {
    return {
      error:
        "Supabase belum dikonfigurasi di .env.local, sehingga upload file langsung belum aktif (gunakan URL gambar atau isi .env.local).",
    };
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = `${folder}/${Date.now()}-${cleanName}`;

  const arrayBuffer = await file.arrayBuffer();
  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, arrayBuffer, {
      contentType: file.type || "image/jpeg",
      upsert: true,
    });

  if (uploadError) {
    return { error: `Gagal upload ke Storage: ${uploadError.message}` };
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return { url: data.publicUrl };
}

export async function fetchAdminDataAction(): Promise<{
  connected: boolean;
  projects: Record<string, unknown>[];
  drawings: Record<string, unknown>[];
}> {
  const isAuth = await checkAdminSession();
  if (!isAuth || !supabase) {
    return { connected: Boolean(supabase), projects: [], drawings: [] };
  }

  const [projRes, drawRes] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("drawings")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return {
    connected: true,
    projects: projRes.data ?? [],
    drawings: drawRes.data ?? [],
  };
}

export async function saveProjectAction(formData: FormData): Promise<{
  success: boolean;
  message: string;
}> {
  const isAuth = await checkAdminSession();
  if (!isAuth) {
    return { success: false, message: "Sesi tidak valid. Silakan login ulang." };
  }

  const id = String(formData.get("id") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const category = String(formData.get("category") || "Web").trim();
  const description = String(formData.get("description") || "").trim();
  const techRaw = String(formData.get("tech_stack") || "").trim();
  let image_url = String(formData.get("image_url") || "").trim();
  const demo_url = String(formData.get("demo_url") || "").trim();
  const github_url = String(formData.get("github_url") || "").trim();

  if (!title || !description) {
    return {
      success: false,
      message: "Judul dan deskripsi project wajib diisi.",
    };
  }

  const uploadRes = await uploadFileIfPresent(
    formData.get("image_file"),
    "projects"
  );
  if (uploadRes.error) {
    return { success: false, message: uploadRes.error };
  }
  if (uploadRes.url) {
    image_url = uploadRes.url;
  }

  const tech_stack = techRaw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!supabase) {
    return {
      success: true,
      message: `[Simulasi Berhasil] Project "${title}" siap! Isi NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local untuk menyimpan permanen.`,
    };
  }

  if (id) {
    const { error } = await supabase
      .from("projects")
      .update({
        title,
        category,
        description,
        tech_stack,
        image_url: image_url || "/dokumentasi/FTIK Tekno.png",
        demo_url: demo_url || null,
        github_url: github_url || null,
      })
      .eq("id", id);

    if (error) {
      return { success: false, message: `Gagal update project: ${error.message}` };
    }
    return { success: true, message: `Project "${title}" berhasil diperbarui!` };
  }

  const { error } = await supabase.from("projects").insert([
    {
      title,
      category,
      description,
      tech_stack,
      image_url: image_url || "/dokumentasi/FTIK Tekno.png",
      demo_url: demo_url || null,
      github_url: github_url || null,
    },
  ]);

  if (error) {
    return {
      success: false,
      message: `Gagal menyimpan ke Supabase: ${error.message}`,
    };
  }

  return {
    success: true,
    message: `Project "${title}" berhasil ditambahkan ke Supabase!`,
  };
}

export async function deleteProjectAction(id: string): Promise<{
  success: boolean;
  message: string;
}> {
  const isAuth = await checkAdminSession();
  if (!isAuth || !supabase) {
    return { success: false, message: "Tidak dapat menghapus data." };
  }

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) {
    return { success: false, message: error.message };
  }
  return { success: true, message: "Project berhasil dihapus." };
}

export async function saveMediaItemAction(formData: FormData): Promise<{
  success: boolean;
  message: string;
}> {
  const isAuth = await checkAdminSession();
  if (!isAuth) {
    return { success: false, message: "Sesi tidak valid. Silakan login ulang." };
  }

  const id = String(formData.get("id") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const category = String(formData.get("category") || "Anime Studies A5").trim();
  let image_url = String(formData.get("image_url") || "").trim();

  if (!title) {
    return { success: false, message: "Judul gambar wajib diisi." };
  }

  const uploadRes = await uploadFileIfPresent(
    formData.get("image_file"),
    "hobbies-gallery"
  );
  if (uploadRes.error) {
    return { success: false, message: uploadRes.error };
  }
  if (uploadRes.url) {
    image_url = uploadRes.url;
  }

  if (!image_url) {
    return {
      success: false,
      message: "Silakan pilih file gambar atau masukkan URL gambar.",
    };
  }

  if (!supabase) {
    return {
      success: true,
      message: `[Simulasi Berhasil] Gambar "${title}" (${category}) tervalidasi! Hubungkan Supabase di .env.local untuk mengunggah langsung.`,
    };
  }

  if (id) {
    const { error } = await supabase
      .from("drawings")
      .update({
        title,
        category,
        image_url,
      })
      .eq("id", id);

    if (error) {
      return { success: false, message: `Gagal mengganti foto: ${error.message}` };
    }
    return {
      success: true,
      message: `Foto & data "${title}" berhasil diperbarui!`,
    };
  }

  const { error } = await supabase.from("drawings").insert([
    {
      title,
      category,
      image_url,
    },
  ]);

  if (error) {
    return {
      success: false,
      message: `Gagal menyimpan ke Supabase: ${error.message}`,
    };
  }

  return {
    success: true,
    message: `Gambar "${title}" (${category}) berhasil disimpan ke Supabase!`,
  };
}

export async function deleteMediaItemAction(id: string): Promise<{
  success: boolean;
  message: string;
}> {
  const isAuth = await checkAdminSession();
  if (!isAuth || !supabase) {
    return { success: false, message: "Tidak dapat menghapus data." };
  }

  const { error } = await supabase.from("drawings").delete().eq("id", id);
  if (error) {
    return { success: false, message: error.message };
  }
  return { success: true, message: "Gambar berhasil dihapus." };
}
