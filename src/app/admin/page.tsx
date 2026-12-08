"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import {
  verifyAdminPassword,
  checkAdminSession,
  logoutAdminAction,
  fetchAdminDataAction,
  saveProjectAction,
  deleteProjectAction,
  saveMediaItemAction,
  deleteMediaItemAction,
} from "./actions";
import {
  Lock,
  FolderPlus,
  ImagePlus,
  Database,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Pencil,
  Trash2,
  Upload,
  Gamepad2,
  Layers,
  Palette,
} from "lucide-react";

type AdminTab = "projects" | "drawings" | "hobbies";

interface ProjectRow {
  id: string;
  title: string;
  category: string;
  description: string;
  tech_stack: string[];
  image_url: string;
  demo_url?: string;
  github_url?: string;
}

interface MediaRow {
  id: string;
  title: string;
  category: string;
  image_url: string;
}

export default function HiddenAdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("projects");

  const [supabaseConnected, setSupabaseConnected] = useState(false);
  const [projectsList, setProjectsList] = useState<ProjectRow[]>([]);
  const [mediaList, setMediaList] = useState<MediaRow[]>([]);

  const [editingProject, setEditingProject] = useState<ProjectRow | null>(null);
  const [editingMedia, setEditingMedia] = useState<MediaRow | null>(null);

  const [projectStatus, setProjectStatus] = useState<{
    ok: boolean;
    msg: string;
  } | null>(null);
  const [mediaStatus, setMediaStatus] = useState<{
    ok: boolean;
    msg: string;
  } | null>(null);

  const [isPending, startTransition] = useTransition();

  const loadData = async () => {
    const res = await fetchAdminDataAction();
    setSupabaseConnected(res.connected);
    setProjectsList(res.projects as unknown as ProjectRow[]);
    setMediaList(res.drawings as unknown as MediaRow[]);
  };

  useEffect(() => {
    checkAdminSession().then((active) => {
      if (active) {
        setIsAuthenticated(true);
        loadData();
      }
    });
  }, []);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setAuthError("");

    startTransition(async () => {
      const res = await verifyAdminPassword(formData);
      if (res.success) {
        setIsAuthenticated(true);
        await loadData();
      } else {
        setAuthError(res.message);
      }
    });
  };

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAdminAction();
      setIsAuthenticated(false);
    });
  };

  const handleProjectSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setProjectStatus(null);

    startTransition(async () => {
      const res = await saveProjectAction(formData);
      setProjectStatus({ ok: res.success, msg: res.message });
      if (res.success) {
        setEditingProject(null);
        form.reset();
        await loadData();
      }
    });
  };

  const handleDeleteProject = (id: string) => {
    startTransition(async () => {
      const res = await deleteProjectAction(id);
      setProjectStatus({ ok: res.success, msg: res.message });
      await loadData();
    });
  };

  const handleMediaSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setMediaStatus(null);

    startTransition(async () => {
      const res = await saveMediaItemAction(formData);
      setMediaStatus({ ok: res.success, msg: res.message });
      if (res.success) {
        setEditingMedia(null);
        form.reset();
        await loadData();
      }
    });
  };

  const handleDeleteMedia = (id: string) => {
    startTransition(async () => {
      const res = await deleteMediaItemAction(id);
      setMediaStatus({ ok: res.success, msg: res.message });
      await loadData();
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-md rounded-3xl border border-white/85 bg-sky-50/90 p-8 backdrop-blur-xl shadow-2xl">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-200 bg-sky-100 text-sky-700">
            <Lock className="h-6 w-6" />
          </div>

          <h1 className="text-center text-2xl font-extrabold text-slate-900">
            Restricted Console
          </h1>
          <p className="mt-1.5 text-center text-xs text-slate-500">
            Validasi Server Action dengan variabel{" "}
            <code className="font-bold text-sky-700">ADMIN_PASSWORD</code> pada{" "}
            <code className="font-bold text-sky-700">.env.local</code>
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Master Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="Masukkan password admin..."
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none"
              />
            </div>

            {authError && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-50"
            >
              {isPending ? "Memverifikasi..." : "Masuk ke Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
      {/* Header Dashboard */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/85 bg-sky-50/90 p-5 sm:p-6 shadow-xl backdrop-blur-md">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
              Authenticated Session
            </span>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                supabaseConnected
                  ? "bg-sky-100 text-sky-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {supabaseConnected
                ? "Supabase Terhubung"
                : "Mode Simulasi (.env.local belum diisi)"}
            </span>
          </div>
          <h1 className="mt-2 text-xl sm:text-3xl font-extrabold text-slate-900">
            Portfolio CMS — Kelola Semua Foto &amp; Konten
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Tambah, ganti foto, atau hapus konten untuk menu{" "}
            <strong>Projects</strong>, <strong>Galeri Gambar</strong>, dan{" "}
            <strong>Hobi (Genshin Showcase)</strong>.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" />
          <span>Kunci Sesi</span>
        </button>
      </div>

      {/* Tab Switcher untuk 3 Bagian Utama */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTab("projects")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
            activeTab === "projects"
              ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md"
              : "border border-sky-200 bg-white/85 text-slate-700 hover:bg-sky-50"
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>Menu Projects</span>
        </button>

        <button
          onClick={() => setActiveTab("drawings")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
            activeTab === "drawings"
              ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md"
              : "border border-sky-200 bg-white/85 text-slate-700 hover:bg-sky-50"
          }`}
        >
          <Palette className="h-4 w-4" />
          <span>Menu Galeri Gambar</span>
        </button>

        <button
          onClick={() => setActiveTab("hobbies")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
            activeTab === "hobbies"
              ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md"
              : "border border-sky-200 bg-white/85 text-slate-700 hover:bg-sky-50"
          }`}
        >
          <Gamepad2 className="h-4 w-4" />
          <span>Menu Hobi &amp; Genshin</span>
        </button>
      </div>

      {/* ================================================================
          TAB 1: PROJECTS CRUD (TAMBAH, GANTI FOTO, EDIT, HAPUS)
         ================================================================ */}
      {activeTab === "projects" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-5 rounded-3xl border border-white/85 bg-sky-50/90 p-6 shadow-xl backdrop-blur-md">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-sky-100 p-2.5 text-sky-700">
                  <FolderPlus className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {editingProject ? "Edit / Ganti Foto Project" : "Tambah Project Baru"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Tabel <code>projects</code> &amp; Storage{" "}
                    <code>portfolio-media</code>
                  </p>
                </div>
              </div>
              {editingProject && (
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Batal Edit
                </button>
              )}
            </div>

            <form
              key={editingProject?.id || "new-project"}
              onSubmit={handleProjectSubmit}
              className="space-y-4"
            >
              <input
                type="hidden"
                name="id"
                defaultValue={editingProject?.id || ""}
              />

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Judul Project
                </label>
                <input
                  name="title"
                  required
                  defaultValue={editingProject?.title || ""}
                  placeholder="Contoh: Morph Bandar Lampung"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Kategori
                  </label>
                  <select
                    name="category"
                    defaultValue={editingProject?.category || "Web"}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="Web">Web</option>
                    <option value="Mobile">Mobile</option>
                    <option value="AIoT & Jaringan">AIoT &amp; Jaringan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Tech Stack (koma)
                  </label>
                  <input
                    name="tech_stack"
                    required
                    defaultValue={
                      editingProject?.tech_stack?.join(", ") || ""
                    }
                    placeholder="React.js, Next.js, NestJS"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Deskripsi Singkat
                </label>
                <textarea
                  name="description"
                  rows={3}
                  required
                  defaultValue={editingProject?.description || ""}
                  placeholder="Jelaskan fitur utama dan arsitektur proyek..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </div>

              {/* Upload File Gambar atau URL */}
              <div className="rounded-2xl border border-sky-200 bg-white/80 p-3.5 space-y-2.5">
                <label className="flex items-center gap-1.5 text-xs font-bold text-sky-800">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload / Ganti Foto Thumbnail (Supabase Storage)</span>
                </label>
                <input
                  type="file"
                  name="image_file"
                  accept="image/*"
                  className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-sky-100 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-sky-800 hover:file:bg-sky-200"
                />
                <input
                  name="image_url"
                  defaultValue={editingProject?.image_url || ""}
                  placeholder="Atau tempel URL / path gambar (/dokumentasi/...)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  name="demo_url"
                  defaultValue={editingProject?.demo_url || ""}
                  placeholder="URL Live Demo (https://...)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 focus:border-sky-500 focus:outline-none"
                />
                <input
                  name="github_url"
                  defaultValue={editingProject?.github_url || ""}
                  placeholder="URL GitHub (https://...)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </div>

              {projectStatus && (
                <div
                  className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                    projectStatus.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{projectStatus.msg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-50"
              >
                {editingProject ? "Simpan Perubahan Project" : "Tambah Project"}
              </button>
            </form>
          </section>

          {/* Daftar Project di Supabase */}
          <section className="lg:col-span-7 rounded-3xl border border-white/85 bg-sky-50/90 p-6 shadow-xl backdrop-blur-md">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Daftar Project Tersimpan (Supabase)
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Klik <strong>Edit / Ganti Foto</strong> untuk memperbarui gambar
              atau detail project.
            </p>

            {projectsList.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-sky-300 bg-white/60 p-8 text-center text-xs text-slate-600">
                Belum ada data di tabel <code>projects</code> Supabase (atau
                variabel <code>.env.local</code> belum dihubungkan). Tambahkan
                project lewat form di sebelah kiri.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {projectsList.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-white p-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-sky-100">
                        <Image
                          src={proj.image_url || "/dokumentasi/FTIK Tekno.png"}
                          alt={proj.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-sky-700">
                          {proj.category}
                        </span>
                        <h4 className="truncate text-sm font-bold text-slate-900">
                          {proj.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        onClick={() => setEditingProject(proj)}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-100 px-2.5 py-1.5 text-xs font-bold text-sky-800 hover:bg-sky-200"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Ganti Foto</span>
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="rounded-lg bg-rose-100 p-1.5 text-rose-700 hover:bg-rose-200"
                        title="Hapus"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ================================================================
          TAB 2 & 3: GALERI GAMBAR & HOBI / GENSHIN SHOWCASE CRUD
         ================================================================ */}
      {(activeTab === "drawings" || activeTab === "hobbies") && (
        <div className="grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-5 rounded-3xl border border-white/85 bg-sky-50/90 p-6 shadow-xl backdrop-blur-md">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-100 p-2.5 text-indigo-700">
                  <ImagePlus className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {editingMedia
                      ? "Ganti Foto & Edit Data"
                      : activeTab === "hobbies"
                      ? "Tambah / Ganti Foto Hobi & Genshin"
                      : "Tambah Gambar Sketsa Baru"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Tabel <code>drawings</code> &amp; Storage{" "}
                    <code>portfolio-media</code>
                  </p>
                </div>
              </div>
              {editingMedia && (
                <button
                  type="button"
                  onClick={() => setEditingMedia(null)}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Batal Edit
                </button>
              )}
            </div>

            <form
              key={editingMedia?.id || activeTab}
              onSubmit={handleMediaSubmit}
              className="space-y-4"
            >
              <input
                type="hidden"
                name="id"
                defaultValue={editingMedia?.id || ""}
              />

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Judul Gambar / Karya
                </label>
                <input
                  name="title"
                  required
                  defaultValue={editingMedia?.title || ""}
                  placeholder={
                    activeTab === "hobbies"
                      ? "Contoh: Build Arlecchino Terbaru"
                      : "Contoh: Anime Character Study IV"
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Kategori Menu Tujuan
                </label>
                <select
                  name="category"
                  defaultValue={
                    editingMedia?.category ||
                    (activeTab === "hobbies"
                      ? "Genshin Impact Showcase"
                      : "Anime Studies A5")
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="Anime Studies A5">
                    Buku Sketsa — Anime Studies A5
                  </option>
                  <option value="Digital & Concept A5">
                    Buku Sketsa — Digital &amp; Concept A5
                  </option>
                  <option value="Mixed Media A5">
                    Buku Sketsa — Mixed Media A5
                  </option>
                  <option value="Genshin Impact Showcase">
                    Hobi — Genshin Impact Showcase
                  </option>
                </select>
              </div>

              <div className="rounded-2xl border border-indigo-200 bg-white/80 p-3.5 space-y-2.5">
                <label className="flex items-center gap-1.5 text-xs font-bold text-indigo-800">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload / Ganti File Foto Langsung</span>
                </label>
                <input
                  type="file"
                  name="image_file"
                  accept="image/*"
                  className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-100 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-indigo-800 hover:file:bg-indigo-200"
                />
                <input
                  name="image_url"
                  defaultValue={editingMedia?.image_url || ""}
                  placeholder="Atau tempel URL / path gambar (/gambar/... atau /game/...)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {mediaStatus && (
                <div
                  className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                    mediaStatus.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{mediaStatus.msg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-sky-600 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-50"
              >
                {editingMedia ? "Simpan Perubahan Foto" : "Upload & Simpan Gambar"}
              </button>
            </form>
          </section>

          {/* Daftar Gambar & Hobi di Supabase */}
          <section className="lg:col-span-7 rounded-3xl border border-white/85 bg-sky-50/90 p-6 shadow-xl backdrop-blur-md">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Daftar Gambar Galeri &amp; Hobi (Supabase)
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Klik <strong>Ganti Foto</strong> untuk mengganti gambar atau{" "}
              <strong>Hapus</strong>.
            </p>

            {mediaList.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-indigo-300 bg-white/60 p-8 text-center text-xs text-slate-600">
                Belum ada gambar tambahan di tabel <code>drawings</code>{" "}
                Supabase. Unggah foto baru lewat form di sebelah kiri.
              </div>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {mediaList.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-white p-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-indigo-50">
                        <Image
                          src={item.image_url}
                          alt={item.title}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-indigo-700">
                          {item.category}
                        </span>
                        <h4 className="truncate text-xs sm:text-sm font-bold text-slate-900">
                          {item.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => setEditingMedia(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-100 px-2.5 py-1.5 text-[11px] font-bold text-indigo-800 hover:bg-indigo-200"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Ganti</span>
                      </button>
                      <button
                        onClick={() => handleDeleteMedia(item.id)}
                        className="rounded-lg bg-rose-100 p-1.5 text-rose-700 hover:bg-rose-200"
                        title="Hapus"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Panduan SQL & Storage Bucket Supabase */}
      <section className="rounded-3xl border border-white/85 bg-sky-50/90 p-6 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-2 text-sky-700">
          <Database className="h-5 w-5" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider">
            Panduan SQL &amp; Storage Bucket Supabase
          </h3>
        </div>
        <p className="mt-2 text-xs text-slate-600">
          1) Buat bucket Storage publik bernama{" "}
          <code className="font-bold text-sky-700">portfolio-media</code> (centang{" "}
          <em>Public bucket</em> dan tambahkan policy SELECT/INSERT/UPDATE/DELETE).
          2) Jalankan SQL berikut di Supabase SQL Editor:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-2xl bg-slate-900 p-4 text-[11px] leading-relaxed text-slate-100">
{`create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text default 'Web',
  description text not null,
  tech_stack text[] default '{}',
  image_url text,
  demo_url text,
  github_url text,
  created_at timestamptz default now()
);

create table if not exists drawings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text default 'Anime Studies A5',
  image_url text not null,
  created_at timestamptz default now()
);`}
        </pre>
      </section>
    </div>
  );
}
