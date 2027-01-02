"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  LogOut,
  Pencil,
  Trash2,
  Upload,
  Video,
  X,
} from "lucide-react";
import type { GalleryCategory, OwnerMediaRecord } from "@/types";
import { createClient } from "@/lib/supabase/client";
import {
  ALLOWED_GALLERY_CATEGORIES,
  formatFileSize,
  getFileExtension,
  validateMediaFile,
} from "@/lib/mediaValidation";
import styles from "./OwnerDashboard.module.css";

interface OwnerDashboardProps {
  ownerEmail: string;
  initialMedia: OwnerMediaRecord[];
}

type StatusFilter = "all" | "published" | "draft";

function uploadToSignedSupabaseUrl(
  signedUrl: string,
  file: File,
  onProgress: (percent: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", signedUrl);
    xhr.setRequestHeader(
      "Content-Type",
      file.type || "application/octet-stream"
    );
    xhr.setRequestHeader("x-upsert", "false");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve();
      } else {
        reject(new Error(`Storage upload failed (HTTP ${xhr.status}).`));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during upload."));
    xhr.send(file);
  });
}

export function OwnerDashboard({
  ownerEmail,
  initialMedia,
}: OwnerDashboardProps) {
  const router = useRouter();
  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [media, setMedia] = useState<OwnerMediaRecord[]>(initialMedia);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  // Upload state
  const [selectedType, setSelectedType] = useState<"image" | "video" | null>(
    null
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<Exclude<GalleryCategory, "All">>("Home Training");
  const [description, setDescription] = useState("");
  const [publishImmediately, setPublishImmediately] = useState(false);

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] =
    useState<Exclude<GalleryCategory, "All">>("Home Training");
  const [editDescription, setEditDescription] = useState("");

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function resetSelection() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setSelectedType(null);
    setPreviewUrl(null);
    setTitle("");
    setDescription("");
    setPublishImmediately(false);
    setProgress(0);
    if (photoInputRef.current) photoInputRef.current.value = "";
    if (videoInputRef.current) videoInputRef.current.value = "";
  }

  function handleFileChange(
    type: "image" | "video",
    event: ChangeEvent<HTMLInputElement>
  ) {
    setError(null);
    setSuccess(null);
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = validateMediaFile(
      type,
      file.type,
      file.size,
      file.name
    );
    if (validationError) {
      setError(validationError);
      event.target.value = "";
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const objectUrl = URL.createObjectURL(file);

    setSelectedType(type);
    setSelectedFile(file);
    setPreviewUrl(objectUrl);

    if (!title) {
      const cleanedName = file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " ")
        .trim()
        .slice(0, 80);
      setTitle(
        cleanedName || (type === "video" ? "Training Video" : "Training Photo")
      );
    }
  }

  async function handleUpload() {
    if (!selectedFile || !selectedType) {
      setError("Please select a photo or video to upload.");
      return;
    }
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError("Please enter a title for this media item.");
      return;
    }

    setError(null);
    setSuccess(null);
    setUploading(true);
    setProgress(5);

    try {
      // 1. Request short-lived signed Supabase Storage upload URL (owner-only server API)
      const urlRes = await fetch("/api/owner/upload-url", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mediaType: selectedType,
          mimeType: selectedFile.type,
          fileSize: selectedFile.size,
          fileName: selectedFile.name,
        }),
      });

      const urlData = await urlRes.json();
      if (!urlRes.ok) {
        throw new Error(urlData.error || "Could not authorise upload.");
      }

      // 2. Upload file directly to private Supabase Storage bucket "goal-fitness-media"
      await uploadToSignedSupabaseUrl(urlData.signedUrl, selectedFile, (pct) =>
        setProgress(Math.min(92, pct))
      );

      // 3. Save permanent metadata (storage_path, NOT expiring signed URL) to public.gallery_media
      const saveRes = await fetch("/api/owner/media", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: cleanTitle,
          description: description.trim(),
          category,
          media_type: selectedType,
          storage_path: urlData.path,
          format: getFileExtension(selectedFile.name) || null,
          bytes: selectedFile.size,
          is_published: publishImmediately,
        }),
      });

      const saveData = await saveRes.json();
      if (!saveRes.ok) {
        throw new Error(saveData.error || "Failed to save media record.");
      }

      setProgress(100);
      setMedia((prev) => [saveData.media as OwnerMediaRecord, ...prev]);
      setSuccess(
        publishImmediately
          ? "Uploaded to Supabase Storage and published! It is now visible in the public Gallery."
          : "Uploaded as draft to private Storage. Preview it below and click Publish when ready."
      );
      resetSelection();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  }

  function startEdit(item: OwnerMediaRecord) {
    setError(null);
    setSuccess(null);
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditCategory(item.category);
    setEditDescription(item.description || "");
  }

  function cancelEdit() {
    setEditingId(null);
  }

  async function saveEdit(item: OwnerMediaRecord) {
    const cleanTitle = editTitle.trim();
    if (!cleanTitle) {
      setError("Title cannot be empty.");
      return;
    }

    setError(null);
    setSuccess(null);
    setBusyId(item.id);
    try {
      const res = await fetch(`/api/owner/media/${item.id}`, {
        method: "PATCH",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: cleanTitle,
          category: editCategory,
          description: editDescription.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save changes.");
      }
      const updated = data.media as OwnerMediaRecord;
      setMedia((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
      setEditingId(null);
      setSuccess(`Saved changes to "${updated.title}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleTogglePublish(item: OwnerMediaRecord) {
    setError(null);
    setSuccess(null);
    setBusyId(item.id);
    try {
      const res = await fetch(`/api/owner/media/${item.id}`, {
        method: "PATCH",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_published: !item.is_published }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not update publish status.");
      }
      const updated = data.media as OwnerMediaRecord;
      setMedia((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
      setSuccess(
        updated.is_published
          ? `"${updated.title}" is now published in the public Gallery.`
          : `"${updated.title}" was unpublished and is now private.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(item: OwnerMediaRecord) {
    const confirmed = window.confirm(
      `Permanently delete "${item.title}" from Supabase Storage and the website?`
    );
    if (!confirmed) return;

    setError(null);
    setSuccess(null);
    setBusyId(item.id);
    try {
      const res = await fetch(`/api/owner/media/${item.id}`, {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not delete media item.");
      }
      setMedia((prev) => prev.filter((m) => m.id !== item.id));
      if (editingId === item.id) setEditingId(null);
      setSuccess(`Deleted "${item.title}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/owner-login");
    router.refresh();
  }

  const publishedCount = media.filter((m) => m.is_published).length;
  const draftCount = media.length - publishedCount;

  const filteredMedia = media.filter((item) => {
    if (statusFilter === "published") return item.is_published;
    if (statusFilter === "draft") return !item.is_published;
    return true;
  });

  return (
    <section className={styles.page}>
      <div className="container">
        <header className={styles.topBar}>
          <div>
            <span className={styles.eyebrow}>GOAL FITNESS • Owner Only</span>
            <h1 className={styles.heading}>Media Dashboard</h1>
            <p className={styles.ownerMeta}>Signed in as {ownerEmail}</p>
          </div>
          <div className={styles.topActions}>
            <Link href="/gallery" className={styles.secondaryBtn}>
              <ExternalLink size={15} aria-hidden="true" />
              View Gallery
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className={styles.logoutBtn}
            >
              <LogOut size={15} aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </header>

        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{media.length}</div>
            <div className={styles.statLabel}>Total Uploads</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{publishedCount}</div>
            <div className={styles.statLabel}>Published</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{draftCount}</div>
            <div className={styles.statLabel}>Drafts</div>
          </div>
        </div>

        {error && (
          <div className={styles.alertError} role="alert">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className={styles.alertSuccess} role="status">
            <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{success}</span>
          </div>
        )}

        {/* Upload Panel */}
        <div className={styles.uploadPanel}>
          <h2 className={styles.sectionTitle}>Upload New Media</h2>
          <p className={styles.sectionHint}>
            Choose a photo or video directly from your phone or computer. Files
            are stored privately in Supabase Storage until you publish them.
          </p>

          <div className={styles.uploadButtons}>
            <button
              type="button"
              className={`${styles.uploadOption} ${selectedType === "image" ? styles.uploadOptionActive : ""}`}
              onClick={() => photoInputRef.current?.click()}
              disabled={uploading}
            >
              <ImagePlus size={28} color="var(--color-red)" aria-hidden="true" />
              <span className={styles.uploadOptionTitle}>Upload Photos</span>
              <span className={styles.uploadOptionMeta}>
                JPG, PNG, WebP, HEIC • Max 10 MB
              </span>
            </button>

            <button
              type="button"
              className={`${styles.uploadOption} ${selectedType === "video" ? styles.uploadOptionActive : ""}`}
              onClick={() => videoInputRef.current?.click()}
              disabled={uploading}
            >
              <Video size={28} color="var(--color-red)" aria-hidden="true" />
              <span className={styles.uploadOptionTitle}>Upload Videos</span>
              <span className={styles.uploadOptionMeta}>
                MP4, WebM, MOV • Max 100 MB
              </span>
            </button>
          </div>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif"
            className={styles.hiddenInput}
            onChange={(e) => handleFileChange("image", e)}
          />
          <input
            ref={videoInputRef}
            type="file"
            accept="video/mp4,video/webm,video/quicktime,video/x-m4v"
            className={styles.hiddenInput}
            onChange={(e) => handleFileChange("video", e)}
          />

          {selectedFile && previewUrl && (
            <>
              <div className={styles.previewBox}>
                <div className={styles.previewMediaWrap}>
                  {selectedType === "video" ? (
                    <video
                      src={previewUrl}
                      controls
                      playsInline
                      className={styles.previewVideo}
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={previewUrl}
                      alt="Selected preview"
                      className={styles.previewImage}
                    />
                  )}
                </div>
                <div className={styles.previewMeta}>
                  <span>
                    {selectedFile.name} • {formatFileSize(selectedFile.size)}
                  </span>
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={resetSelection}
                    disabled={uploading}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label htmlFor="media-title" className={styles.label}>
                    Title *
                  </label>
                  <input
                    id="media-title"
                    type="text"
                    maxLength={120}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Morning Strength Session"
                    className={styles.input}
                    disabled={uploading}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="media-category" className={styles.label}>
                    Gallery Category
                  </label>
                  <select
                    id="media-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(
                        e.target.value as Exclude<GalleryCategory, "All">
                      )
                    }
                    className={styles.select}
                    disabled={uploading}
                  >
                    {ALLOWED_GALLERY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={`${styles.field} ${styles.fullSpan}`}>
                  <label htmlFor="media-description" className={styles.label}>
                    Caption / Description (Optional)
                  </label>
                  <textarea
                    id="media-description"
                    maxLength={500}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Short caption shown in the gallery lightbox..."
                    className={styles.textarea}
                    disabled={uploading}
                  />
                </div>
              </div>

              {uploading && (
                <div className={styles.progressWrap}>
                  <div className={styles.progressTrack}>
                    <div
                      className={styles.progressBar}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className={styles.progressLabel}>
                    Uploading to Supabase Storage... {progress}%
                  </p>
                </div>
              )}

              <div className={styles.uploadSubmitRow}>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={handleUpload}
                  disabled={uploading}
                >
                  {uploading ? (
                    <>
                      <Loader2 size={17} aria-hidden="true" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload size={17} aria-hidden="true" />
                      {publishImmediately
                        ? "Upload & Publish"
                        : "Upload as Draft"}
                    </>
                  )}
                </button>

                <label className={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={publishImmediately}
                    onChange={(e) => setPublishImmediately(e.target.checked)}
                    disabled={uploading}
                  />
                  <span>Publish immediately to Gallery</span>
                </label>
              </div>
            </>
          )}
        </div>

        {/* Media Library */}
        <div className={styles.libraryHeader}>
          <h2 className={styles.sectionTitle}>Uploaded Media Library</h2>
          <div className={styles.filterTabs} role="group" aria-label="Filter media">
            {(["all", "published", "draft"] as StatusFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                className={`${styles.filterTab} ${statusFilter === tab ? styles.filterTabActive : ""}`}
                onClick={() => setStatusFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {filteredMedia.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No media items in this view yet. Upload a photo or video above.</p>
          </div>
        ) : (
          <div className={styles.mediaGrid}>
            {filteredMedia.map((item) => {
              const isBusy = busyId === item.id;
              const isEditing = editingId === item.id;
              const previewSrc = item.signed_url ?? "";

              return (
                <article key={item.id} className={styles.mediaCard}>
                  <div className={styles.mediaThumbWrap}>
                    {previewSrc ? (
                      item.media_type === "video" ? (
                        <video
                          src={previewSrc}
                          controls
                          preload="metadata"
                          playsInline
                          className={styles.mediaVideo}
                        />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={previewSrc}
                          alt={item.title}
                          loading="lazy"
                          className={styles.mediaThumb}
                        />
                      )
                    ) : (
                      <div className={styles.previewFallback}>
                        Preview unavailable
                      </div>
                    )}
                    <span
                      className={`${styles.statusBadge} ${item.is_published ? styles.statusPublished : styles.statusDraft}`}
                    >
                      {item.is_published ? "Published" : "Draft"}
                    </span>
                    <span className={styles.typeBadge}>
                      {item.media_type === "video" ? "Video" : "Photo"}
                    </span>
                  </div>

                  {isEditing ? (
                    <div className={styles.editForm}>
                      <input
                        type="text"
                        maxLength={120}
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className={styles.input}
                        placeholder="Title"
                        disabled={isBusy}
                      />
                      <select
                        value={editCategory}
                        onChange={(e) =>
                          setEditCategory(
                            e.target.value as Exclude<GalleryCategory, "All">
                          )
                        }
                        className={styles.select}
                        disabled={isBusy}
                      >
                        {ALLOWED_GALLERY_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <textarea
                        maxLength={500}
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className={styles.textarea}
                        placeholder="Caption / description"
                        disabled={isBusy}
                      />
                      <div className={styles.editActions}>
                        <button
                          type="button"
                          className={`${styles.actionBtn} ${styles.publishBtn}`}
                          onClick={() => saveEdit(item)}
                          disabled={isBusy}
                        >
                          <Check size={14} aria-hidden="true" />
                          Save
                        </button>
                        <button
                          type="button"
                          className={styles.actionBtn}
                          onClick={cancelEdit}
                          disabled={isBusy}
                        >
                          <X size={14} aria-hidden="true" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className={styles.cardBody}>
                        <span className={styles.cardCat}>{item.category}</span>
                        <h3 className={styles.cardTitle}>{item.title}</h3>
                        {item.description && (
                          <p className={styles.cardDesc}>{item.description}</p>
                        )}
                        <p className={styles.cardMeta}>
                          {new Date(item.created_at).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                          {item.bytes ? ` • ${formatFileSize(item.bytes)}` : ""}
                        </p>
                      </div>

                      <div className={styles.cardActionsTriple}>
                        <button
                          type="button"
                          className={`${styles.actionBtn} ${!item.is_published ? styles.publishBtn : ""}`}
                          onClick={() => handleTogglePublish(item)}
                          disabled={isBusy}
                        >
                          {item.is_published ? (
                            <>
                              <EyeOff size={14} aria-hidden="true" />
                              Unpublish
                            </>
                          ) : (
                            <>
                              <Eye size={14} aria-hidden="true" />
                              Publish
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          className={styles.actionBtn}
                          onClick={() => startEdit(item)}
                          disabled={isBusy}
                          aria-label={`Edit ${item.title}`}
                        >
                          <Pencil size={14} aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          className={styles.deleteBtn}
                          onClick={() => handleDelete(item)}
                          disabled={isBusy}
                          aria-label={`Delete ${item.title}`}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
