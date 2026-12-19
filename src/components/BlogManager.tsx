"use client";

import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  FileText,
  X,
  AlignLeft,
  Heading,
  List,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Table as TableIcon,
  Link as LinkIcon,
  Bold,
  Italic,
  Link2Off,
  ExternalLink,
  Check,
} from "lucide-react";
import { BASE_PATH } from "@/lib/config";
import { BLOG_CATEGORIES, type BlogBlock, type BlogPost } from "@/lib/blogs";

interface ImageUploadFieldProps {
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
  label?: string;
  onNotify: (msg: string) => void;
}

function ImageUploadField({
  value,
  onChange,
  placeholder = "Image URL",
  label,
  onNotify,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch(`${BASE_PATH}/api/admin/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUri: String(reader.result || "") }),
        });
        const data = (await res.json()) as { url?: string; error?: string };
        if (res.ok && data.url) {
          onChange(data.url);
          onNotify("Image uploaded successfully.");
        } else {
          onNotify(data.error || "Failed to upload image.");
        }
      } catch {
        onNotify("Error uploading image.");
      } finally {
        setUploading(false);
        e.target.value = "";
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ display: "grid", gap: "6px" }}>
      {label ? <label style={{ margin: 0 }}>{label}</label> : null}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <input
          type="text"
          style={{ flex: 1 }}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <label
          className="btn btn-o btn-sm"
          style={{
            margin: 0,
            cursor: uploading ? "wait" : "pointer",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {uploading ? (
            <>
              <RefreshCw size={13} className="adm-spin" /> Uploading...
            </>
          ) : (
            "Upload File"
          )}
          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      </div>
    </div>
  );
}

function MarkdownEditor({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [savedRange, setSavedRange] = useState<Range | null>(null);

  const [activeLinkEl, setActiveLinkEl] = useState<HTMLAnchorElement | null>(
    null
  );
  const [isEditingPopoverLink, setIsEditingPopoverLink] = useState(false);
  const [popoverLinkUrlInput, setPopoverLinkUrlInput] = useState("");
  const [popoverPosition, setPopoverPosition] = useState({ top: 0, left: 0 });
  const popoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const markdownToHtml = (md: string): string => {
    if (!md) return "";
    let html = md
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    html = html.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>");
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
    html = html.replace(
      /\[(.*?)\]\((.*?)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--persimmon);text-decoration:underline;">$1</a>'
    );
    html = html.replace(/\n/g, "<br>");
    return html;
  };

  const htmlToMarkdown = (html: string): string => {
    if (!html) return "";
    let doc: Document;
    try {
      doc = new DOMParser().parseFromString(html, "text/html");
    } catch {
      return html;
    }

    function processNode(node: Node): string {
      if (node.nodeType === Node.TEXT_NODE) return node.textContent || "";
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        const tagName = el.tagName.toLowerCase();
        let childrenVal = "";
        for (let i = 0; i < el.childNodes.length; i++) {
          childrenVal += processNode(el.childNodes[i]);
        }
        switch (tagName) {
          case "strong":
          case "b":
            return childrenVal.trim() ? `**${childrenVal}**` : "";
          case "em":
          case "i":
            return childrenVal.trim() ? `*${childrenVal}*` : "";
          case "a": {
            const href = el.getAttribute("href") || "";
            return childrenVal.trim() ? `[${childrenVal}](${href})` : "";
          }
          case "br":
            return "\n";
          case "p":
          case "div":
            return childrenVal ? `${childrenVal}\n` : "";
          default:
            return childrenVal;
        }
      }
      return "";
    }

    let markdown = "";
    for (let i = 0; i < doc.body.childNodes.length; i++) {
      markdown += processNode(doc.body.childNodes[i]);
    }
    return markdown
      .replace(/\u00A0/g, " ")
      .replace(/\r/g, "")
      .replace(/\n{3,}/g, "\n\n");
  };

  useEffect(() => {
    if (editorRef.current) {
      const currentMarkdown = htmlToMarkdown(editorRef.current.innerHTML);
      if (value !== currentMarkdown) {
        editorRef.current.innerHTML = markdownToHtml(value);
      }
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(htmlToMarkdown(editorRef.current.innerHTML));
    }
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      setSavedRange(sel.getRangeAt(0));
    }
  };

  const restoreSelection = () => {
    const sel = window.getSelection();
    if (sel && savedRange) {
      sel.removeAllRanges();
      sel.addRange(savedRange);
    }
  };

  const executeCommand = (command: string, val = "") => {
    editorRef.current?.focus();
    const sel = window.getSelection();
    const hasSelection = sel && !sel.isCollapsed;
    document.execCommand(command, false, val);
    if (hasSelection && sel && sel.rangeCount > 0) {
      sel.collapseToEnd();
    }
    handleInput();
  };

  const styleAllLinks = () => {
    editorRef.current?.querySelectorAll("a").forEach((a) => {
      (a as HTMLElement).style.color = "var(--persimmon)";
      (a as HTMLElement).style.textDecoration = "underline";
    });
  };

  const addLink = () => {
    if (!linkUrl.trim()) return;
    restoreSelection();
    executeCommand("createLink", linkUrl.trim());
    styleAllLinks();
    setShowLinkInput(false);
    setLinkUrl("");
  };

  const handleMouseOver = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === "A") {
      if (popoverTimeoutRef.current) clearTimeout(popoverTimeoutRef.current);
      const a = target as HTMLAnchorElement;
      const rect = a.getBoundingClientRect();
      const parentRect = editorRef.current?.parentElement?.getBoundingClientRect();
      if (parentRect) {
        setPopoverPosition({
          top: rect.bottom - parentRect.top + 4,
          left: Math.max(0, rect.left - parentRect.left),
        });
      }
      setActiveLinkEl(a);
      setPopoverLinkUrlInput(a.getAttribute("href") || "");
      setIsEditingPopoverLink(false);
    }
  };

  const handleMouseLeave = () => {
    popoverTimeoutRef.current = setTimeout(() => {
      setActiveLinkEl(null);
      setIsEditingPopoverLink(false);
    }, 220);
  };

  const handleSavePopoverLink = () => {
    if (activeLinkEl && popoverLinkUrlInput.trim()) {
      activeLinkEl.setAttribute("href", popoverLinkUrlInput.trim());
      handleInput();
    }
    setActiveLinkEl(null);
    setIsEditingPopoverLink(false);
  };

  const handleRemovePopoverLink = () => {
    if (activeLinkEl) {
      const text = document.createTextNode(activeLinkEl.textContent || "");
      activeLinkEl.parentNode?.replaceChild(text, activeLinkEl);
      handleInput();
    }
    setActiveLinkEl(null);
    setIsEditingPopoverLink(false);
  };

  return (
    <div style={{ position: "relative" }}>
      <div className="adm-md-toolbar">
        <button
          type="button"
          className="adm-icon-btn"
          title="Bold"
          onMouseDown={(e) => {
            e.preventDefault();
            executeCommand("bold");
          }}
        >
          <Bold size={13} />
        </button>
        <button
          type="button"
          className="adm-icon-btn"
          title="Italic"
          onMouseDown={(e) => {
            e.preventDefault();
            executeCommand("italic");
          }}
        >
          <Italic size={13} />
        </button>
        <button
          type="button"
          className="adm-icon-btn"
          title="Add link"
          onMouseDown={(e) => {
            e.preventDefault();
            saveSelection();
            setShowLinkInput((prev) => !prev);
          }}
        >
          <LinkIcon size={13} />
        </button>

        {showLinkInput ? (
          <div style={{ display: "flex", gap: "6px", flex: 1, minWidth: "200px" }}>
            <input
              type="url"
              placeholder="https://..."
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              style={{ padding: "5px 10px", fontSize: ".8rem", flex: 1 }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addLink();
                }
              }}
            />
            <button
              type="button"
              className="btn btn-p btn-sm"
              onClick={addLink}
            >
              Add
            </button>
            <button
              type="button"
              className="adm-icon-btn"
              onClick={() => {
                setShowLinkInput(false);
                setLinkUrl("");
              }}
            >
              Cancel
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onMouseOver={handleMouseOver}
        onMouseLeave={handleMouseLeave}
        className="adm-md-body"
        style={{ minHeight: `${rows * 28}px` }}
        data-placeholder={placeholder}
      />

      {activeLinkEl ? (
        <div
          className="adm-link-popover"
          style={{ top: popoverPosition.top, left: popoverPosition.left }}
          onMouseEnter={() => {
            if (popoverTimeoutRef.current)
              clearTimeout(popoverTimeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
        >
          {isEditingPopoverLink ? (
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <input
                type="url"
                value={popoverLinkUrlInput}
                onChange={(e) => setPopoverLinkUrlInput(e.target.value)}
                style={{ padding: "4px 8px", fontSize: ".78rem", width: "180px" }}
              />
              <button
                type="button"
                className="adm-icon-btn"
                onClick={handleSavePopoverLink}
                title="Save link"
              >
                <Check size={12} />
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <a
                href={activeLinkEl.getAttribute("href") || "#"}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: ".78rem",
                  color: "var(--persimmon)",
                  maxWidth: "160px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {activeLinkEl.getAttribute("href")}
              </a>
              <ExternalLink size={12} style={{ color: "var(--muted)" }} />
              <button
                type="button"
                className="adm-icon-btn"
                onClick={() => setIsEditingPopoverLink(true)}
                title="Edit link"
              >
                <Pencil size={12} />
              </button>
              <button
                type="button"
                className="adm-icon-btn danger"
                onClick={handleRemovePopoverLink}
                title="Remove link"
              >
                <Link2Off size={12} />
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

const BLOCK_TYPES: {
  type: BlogBlock["type"];
  label: string;
  icon: typeof AlignLeft;
}[] = [
  { type: "paragraph", label: "Paragraph", icon: AlignLeft },
  { type: "heading", label: "Heading (H2-H4)", icon: Heading },
  { type: "subheading", label: "Subheading", icon: Heading },
  { type: "list", label: "List Items", icon: List },
  { type: "callout", label: "Callout Box", icon: HelpCircle },
  { type: "image", label: "Single Image", icon: ImageIcon },
  { type: "slideshow", label: "Slideshow", icon: Layers },
  { type: "table", label: "Table", icon: TableIcon },
  { type: "divider", label: "Divider", icon: AlignLeft },
];

export function BlogManager({
  onNotify,
}: {
  onNotify: (msg: string) => void;
}) {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [insertMenuIndex, setInsertMenuIndex] = useState<number | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [category, setCategory] = useState("guides");
  const [tag, setTag] = useState("Import Guides");
  const [icon, setIcon] = useState("🇰🇷");
  const [description, setDescription] = useState("");
  const [readTime, setReadTime] = useState("5 min");
  const [featured, setFeatured] = useState(false);
  const [publishedDate, setPublishedDate] = useState("");
  const [authorName, setAuthorName] = useState("M5C Logistics Team");
  const [authorInitials, setAuthorInitials] = useState("M5C");
  const [bannerImage, setBannerImage] = useState("");
  const [bannerImageAlt, setBannerImageAlt] = useState("");
  const [mobileBannerImage, setMobileBannerImage] = useState("");
  const [mobileBannerImageAlt, setMobileBannerImageAlt] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [previewImageAlt, setPreviewImageAlt] = useState("");
  const [activeBannerTab, setActiveBannerTab] = useState<"desktop" | "mobile">(
    "desktop"
  );
  const [contentBlocks, setContentBlocks] = useState<BlogBlock[]>([]);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_PATH}/api/admin/blogs`, {
        cache: "no-store",
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?: BlogPost[];
      };
      if (json.success && Array.isArray(json.data)) {
        setBlogs(json.data);
      }
    } catch {
      onNotify("Failed to fetch blogs from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenNewForm = () => {
    setEditingBlog(null);
    setTitle("");
    setSlug("");
    setMetaTitle("");
    setMetaDescription("");
    setCategory("guides");
    setTag("Import Guides");
    setIcon("🇰🇷");
    setDescription("");
    setReadTime("5 min");
    setFeatured(false);
    setPublishedDate(
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    );
    setAuthorName("M5C Logistics Team");
    setAuthorInitials("M5C");
    setBannerImage("");
    setBannerImageAlt("");
    setMobileBannerImage("");
    setMobileBannerImageAlt("");
    setPreviewImage("");
    setPreviewImageAlt("");
    setActiveBannerTab("desktop");
    setContentBlocks([{ type: "paragraph", text: "", layout: "none" }]);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (blog: BlogPost) => {
    setEditingBlog(blog);
    setTitle(blog.title);
    setSlug(blog.slug);
    setMetaTitle(blog.metaTitle || "");
    setMetaDescription(blog.metaDescription || "");
    setCategory(blog.category || "guides");
    setTag(blog.tag || "Import Guides");
    setIcon(blog.icon || "🇰🇷");
    setDescription(blog.description || "");
    setReadTime(blog.readTime || "5 min");
    setFeatured(Boolean(blog.featured));
    setPublishedDate(blog.publishedDate || "");
    setAuthorName(blog.author?.name || "M5C Logistics Team");
    setAuthorInitials(blog.author?.avatarInitials || "M5C");
    setBannerImage(blog.bannerImage || "");
    setBannerImageAlt(blog.bannerImageAlt || "");
    setMobileBannerImage(blog.mobileBannerImage || "");
    setMobileBannerImageAlt(blog.mobileBannerImageAlt || "");
    setPreviewImage(blog.previewImage || "");
    setPreviewImageAlt(blog.previewImageAlt || "");
    setActiveBannerTab("desktop");
    setContentBlocks(Array.isArray(blog.content) ? blog.content : []);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${BASE_PATH}/api/admin/blogs/${id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as {
        success?: boolean;
        message?: string;
      };
      if (res.ok && json.success) {
        onNotify("Blog post deleted.");
        setConfirmDeleteId(null);
        fetchBlogs();
      } else {
        onNotify(json.message || "Failed to delete post.");
      }
    } catch {
      onNotify("Failed to delete post.");
    }
  };

  const addBlock = (type: BlogBlock["type"], insertIndex?: number) => {
    const newBlock: BlogBlock = { type };
    if (type === "paragraph") {
      newBlock.text = "";
      newBlock.layout = "none";
      newBlock.src = "";
      newBlock.alt = "";
      newBlock.caption = "";
    } else if (type === "subheading" || type === "callout") {
      newBlock.text = "";
    } else if (type === "heading") {
      newBlock.text = "";
      newBlock.style = "h2";
    } else if (type === "slideshow") {
      newBlock.images = [];
    } else if (type === "table") {
      newBlock.tableData = [
        ["Header 1", "Header 2"],
        ["Row 1 Col 1", "Row 1 Col 2"],
      ];
    } else if (type === "list") {
      newBlock.items = [""];
      newBlock.style = "bullet";
    } else if (type === "image") {
      newBlock.src = "";
      newBlock.alt = "";
      newBlock.caption = "";
    }

    if (typeof insertIndex === "number") {
      const next = [...contentBlocks];
      next.splice(insertIndex, 0, newBlock);
      setContentBlocks(next);
      setInsertMenuIndex(null);
    } else {
      setContentBlocks([...contentBlocks, newBlock]);
    }
  };

  const removeBlock = (index: number) => {
    setContentBlocks(contentBlocks.filter((_, idx) => idx !== index));
  };

  const moveBlock = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === contentBlocks.length - 1) return;
    const next = [...contentBlocks];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    [next[index], next[targetIdx]] = [next[targetIdx], next[index]];
    setContentBlocks(next);
  };

  const updateBlock = (index: number, patch: Partial<BlogBlock>) => {
    const next = [...contentBlocks];
    next[index] = { ...next[index], ...patch };
    setContentBlocks(next);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload: BlogPost = {
      title,
      metaTitle,
      metaDescription,
      slug:
        slug ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
      category,
      tag,
      icon,
      description,
      readTime,
      thumbClass:
        category === "skincare"
          ? "thumb-skincare"
          : category === "food"
            ? "thumb-food"
            : category === "logistics"
              ? "thumb-logistics"
              : "thumb-featured",
      featured,
      publishedDate,
      bannerImage,
      bannerImageAlt,
      mobileBannerImage,
      mobileBannerImageAlt,
      previewImage,
      previewImageAlt,
      author: {
        name: authorName,
        avatarInitials: authorInitials,
      },
      content: contentBlocks,
    };

    try {
      const targetId = editingBlog?._id || editingBlog?.id;
      const url = targetId
        ? `${BASE_PATH}/api/admin/blogs/${targetId}`
        : `${BASE_PATH}/api/admin/blogs`;
      const method = targetId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        success?: boolean;
        message?: string;
      };
      if (res.ok && json.success) {
        onNotify(
          editingBlog ? "Blog updated successfully." : "Blog created successfully."
        );
        setIsFormOpen(false);
        fetchBlogs();
      } else {
        onNotify(json.message || "Failed to save blog.");
      }
    } catch {
      onNotify("Failed to save blog post.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <div className="adm-head">
        <div>
          <span className="eyebrow">Content</span>
          <h2>Blog Manager</h2>
        </div>
        {!isFormOpen ? (
          <button
            type="button"
            className="btn btn-p btn-sm"
            onClick={handleOpenNewForm}
          >
            <Plus size={15} /> Create Blog
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-o btn-sm"
            onClick={() => setIsFormOpen(false)}
          >
            ← All Blogs
          </button>
        )}
      </div>

      {isFormOpen ? (
        <form className="card fs" onSubmit={handleFormSubmit}>
          <div className="adm-section-head">
            <div>
              <h3>{editingBlog ? "Edit Blog Post" : "New Blog Post"}</h3>
              <small>
                Fill in the details and build your article with structured
                blocks.
              </small>
            </div>
            <button
              type="button"
              className="adm-icon-btn"
              onClick={() => setIsFormOpen(false)}
              aria-label="Close editor"
            >
              <X size={16} />
            </button>
          </div>

          <div className="f2">
            <div>
              <label htmlFor="blogTitle">Title *</label>
              <input
                id="blogTitle"
                type="text"
                required
                placeholder="e.g. Importing Korean Skincare to India"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="blogSlug">
                Slug <span className="hint">(auto-generated if empty)</span>
              </label>
              <input
                id="blogSlug"
                type="text"
                placeholder="e.g. importing-korean-skincare"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </div>
          </div>

          <div className="f2">
            <div>
              <label htmlFor="blogCategory">Category</label>
              <select
                id="blogCategory"
                value={category}
                onChange={(e) => {
                  const val = e.target.value;
                  setCategory(val);
                  const found = BLOG_CATEGORIES.find((c) => c.id === val);
                  if (found) setTag(found.label);
                }}
              >
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="blogTag">Display Tag</label>
              <input
                id="blogTag"
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="e.g. Import Guides"
              />
            </div>
          </div>

          <div className="f2">
            <div>
              <label htmlFor="blogIcon">Icon / Emoji</label>
              <input
                id="blogIcon"
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="🇰🇷"
              />
            </div>
            <div>
              <label htmlFor="blogReadTime">Read Time</label>
              <input
                id="blogReadTime"
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="5 min"
              />
            </div>
          </div>

          <div className="f2">
            <div>
              <label htmlFor="blogPubDate">Published Date</label>
              <input
                id="blogPubDate"
                type="text"
                value={publishedDate}
                onChange={(e) => setPublishedDate(e.target.value)}
                placeholder="December 19, 2026"
              />
            </div>
            <div className="f2">
              <div>
                <label htmlFor="blogAuthor">Author Name</label>
                <input
                  id="blogAuthor"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="blogInitials">Initials</label>
                <input
                  id="blogInitials"
                  type="text"
                  value={authorInitials}
                  onChange={(e) => setAuthorInitials(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="blogDesc">Summary / Excerpt *</label>
            <textarea
              id="blogDesc"
              rows={2}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short summary shown on the blog listing page..."
            />
          </div>

          <div className="f2">
            <div>
              <label htmlFor="blogMetaTitle">Meta Title (SEO)</label>
              <input
                id="blogMetaTitle"
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Optional SEO title"
              />
            </div>
            <div>
              <label htmlFor="blogMetaDesc">Meta Description (SEO)</label>
              <input
                id="blogMetaDesc"
                type="text"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Optional SEO description"
              />
            </div>
          </div>

          {/* Banner Images */}
          <div style={{ display: "grid", gap: "10px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <label style={{ margin: 0 }}>Banner Image (Optional)</label>
              <div className="adm-seg">
                <button
                  type="button"
                  className={activeBannerTab === "desktop" ? "active" : ""}
                  onClick={() => setActiveBannerTab("desktop")}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  className={activeBannerTab === "mobile" ? "active" : ""}
                  onClick={() => setActiveBannerTab("mobile")}
                >
                  Mobile
                </button>
              </div>
            </div>

            {activeBannerTab === "desktop" ? (
              <div style={{ display: "grid", gap: "8px" }}>
                <ImageUploadField
                  value={bannerImage}
                  onChange={setBannerImage}
                  placeholder="Paste URL or upload desktop banner (1200 x 440)"
                  onNotify={onNotify}
                />
                <input
                  type="text"
                  placeholder="Desktop Banner Alt Text"
                  value={bannerImageAlt}
                  onChange={(e) => setBannerImageAlt(e.target.value)}
                />
              </div>
            ) : (
              <div style={{ display: "grid", gap: "8px" }}>
                <ImageUploadField
                  value={mobileBannerImage}
                  onChange={setMobileBannerImage}
                  placeholder="Paste URL or upload mobile banner (800 x 600)"
                  onNotify={onNotify}
                />
                <input
                  type="text"
                  placeholder="Mobile Banner Alt Text"
                  value={mobileBannerImageAlt}
                  onChange={(e) => setMobileBannerImageAlt(e.target.value)}
                />
              </div>
            )}
          </div>

          <div style={{ display: "grid", gap: "8px" }}>
            <ImageUploadField
              value={previewImage}
              onChange={setPreviewImage}
              label="Preview Thumbnail Image (Optional)"
              placeholder="16:9 thumbnail URL or upload"
              onNotify={onNotify}
            />
            <input
              type="text"
              placeholder="Preview Image Alt Text"
              value={previewImageAlt}
              onChange={(e) => setPreviewImageAlt(e.target.value)}
            />
          </div>

          <label className="adm-toggle-card">
            <div>
              <b>Feature this post</b>
              <small>Pin this article at the top of the insights page</small>
            </div>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
          </label>

          {/* Content Blocks */}
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: "20px" }}>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ marginBottom: "8px", display: "block" }}>
                Append Section
              </label>
              <div className="adm-actions-row">
                {BLOCK_TYPES.map((bt) => {
                  const IconComp = bt.icon;
                  return (
                    <button
                      key={bt.type}
                      type="button"
                      className="adm-icon-btn"
                      onClick={() => addBlock(bt.type)}
                    >
                      <IconComp size={13} /> {bt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="adm-blog-blocks">
              {contentBlocks.length === 0 ? (
                <div
                  style={{
                    padding: "32px",
                    textAlign: "center",
                    background: "#fff",
                    border: "1px dashed var(--line)",
                    borderRadius: "10px",
                  }}
                >
                  <p className="muted" style={{ margin: 0 }}>
                    No content blocks yet. Pick a block type above to start.
                  </p>
                </div>
              ) : (
                contentBlocks.map((block, idx) => (
                  <div key={idx}>
                    <div className="adm-blog-block">
                      <div className="adm-blog-block-head">
                        <span className="adm-slug-tag">
                          #{idx + 1} · {block.type}
                        </span>
                        <div className="adm-actions-row">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === 0}
                            onClick={() => moveBlock(idx, "up")}
                            title="Move up"
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === contentBlocks.length - 1}
                            onClick={() => moveBlock(idx, "down")}
                            title="Move down"
                          >
                            <ArrowDown size={13} />
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            onClick={() =>
                              setInsertMenuIndex(
                                insertMenuIndex === idx + 1 ? null : idx + 1
                              )
                            }
                            title="Insert block below"
                          >
                            <Plus size={13} /> Insert below
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn danger"
                            onClick={() => removeBlock(idx)}
                            title="Remove block"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      {block.type === "paragraph" && (
                        <div style={{ display: "grid", gap: "10px" }}>
                          <MarkdownEditor
                            value={block.text || ""}
                            onChange={(val) => updateBlock(idx, { text: val })}
                            placeholder="Write paragraph text..."
                            rows={3}
                          />
                          <div className="f2">
                            <div>
                              <label>Image Layout</label>
                              <select
                                value={block.layout || "none"}
                                onChange={(e) =>
                                  updateBlock(idx, { layout: e.target.value })
                                }
                              >
                                <option value="none">No image</option>
                                <option value="left-image">Image on Left</option>
                                <option value="right-image">
                                  Image on Right
                                </option>
                                <option value="top-image">Image on Top</option>
                                <option value="bottom-image">
                                  Image on Bottom
                                </option>
                              </select>
                            </div>
                            {block.layout && block.layout !== "none" ? (
                              <ImageUploadField
                                label="Block Image"
                                value={block.src || ""}
                                onChange={(url) => updateBlock(idx, { src: url })}
                                onNotify={onNotify}
                              />
                            ) : null}
                          </div>
                          {block.layout && block.layout !== "none" ? (
                            <div className="f2">
                              <input
                                type="text"
                                placeholder="Image alt text"
                                value={block.alt || ""}
                                onChange={(e) =>
                                  updateBlock(idx, { alt: e.target.value })
                                }
                              />
                              <input
                                type="text"
                                placeholder="Image caption (optional)"
                                value={block.caption || ""}
                                onChange={(e) =>
                                  updateBlock(idx, { caption: e.target.value })
                                }
                              />
                            </div>
                          ) : null}
                        </div>
                      )}

                      {block.type === "heading" && (
                        <div className="f2">
                          <select
                            value={block.style || "h2"}
                            onChange={(e) =>
                              updateBlock(idx, { style: e.target.value })
                            }
                          >
                            <option value="h2">H2 — Section Heading</option>
                            <option value="h3">H3 — Subsection</option>
                            <option value="h4">H4 — Small Heading</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Heading text..."
                            value={block.text || ""}
                            onChange={(e) =>
                              updateBlock(idx, { text: e.target.value })
                            }
                          />
                        </div>
                      )}

                      {block.type === "subheading" && (
                        <input
                          type="text"
                          placeholder="Subheading text..."
                          value={block.text || ""}
                          onChange={(e) =>
                            updateBlock(idx, { text: e.target.value })
                          }
                        />
                      )}

                      {block.type === "list" && (
                        <div style={{ display: "grid", gap: "8px" }}>
                          <div style={{ maxWidth: "200px" }}>
                            <select
                              value={block.style || "bullet"}
                              onChange={(e) =>
                                updateBlock(idx, { style: e.target.value })
                              }
                            >
                              <option value="bullet">Bullet List</option>
                              <option value="numbered">Numbered List</option>
                            </select>
                          </div>
                          {(block.items || [""]).map((item, i) => (
                            <div
                              key={i}
                              style={{ display: "flex", gap: "8px" }}
                            >
                              <input
                                type="text"
                                style={{ flex: 1 }}
                                value={item}
                                placeholder={`Item ${i + 1}`}
                                onChange={(e) => {
                                  const nextItems = [...(block.items || [""])];
                                  nextItems[i] = e.target.value;
                                  updateBlock(idx, { items: nextItems });
                                }}
                              />
                              <button
                                type="button"
                                className="adm-icon-btn danger"
                                onClick={() => {
                                  const nextItems = (block.items || [""]).filter(
                                    (_, j) => j !== i
                                  );
                                  updateBlock(idx, {
                                    items: nextItems.length ? nextItems : [""],
                                  });
                                }}
                              >
                                <X size={13} />
                              </button>
                            </div>
                          ))}
                          <div>
                            <button
                              type="button"
                              className="adm-icon-btn"
                              onClick={() =>
                                updateBlock(idx, {
                                  items: [...(block.items || []), ""],
                                })
                              }
                            >
                              <Plus size={13} /> Add list item
                            </button>
                          </div>
                        </div>
                      )}

                      {block.type === "callout" && (
                        <div style={{ display: "grid", gap: "10px" }}>
                          <MarkdownEditor
                            value={block.text || ""}
                            onChange={(val) => updateBlock(idx, { text: val })}
                            placeholder="Callout text..."
                            rows={2}
                          />
                          <div className="f2">
                            <input
                              type="text"
                              placeholder="Button text (optional)"
                              value={block.buttonText || ""}
                              onChange={(e) =>
                                updateBlock(idx, { buttonText: e.target.value })
                              }
                            />
                            <input
                              type="text"
                              placeholder="Button link (e.g. /partnerships)"
                              value={block.buttonLink || ""}
                              onChange={(e) =>
                                updateBlock(idx, { buttonLink: e.target.value })
                              }
                            />
                          </div>
                        </div>
                      )}

                      {block.type === "image" && (
                        <div style={{ display: "grid", gap: "8px" }}>
                          <ImageUploadField
                            value={block.src || ""}
                            onChange={(url) => updateBlock(idx, { src: url })}
                            label="Image"
                            onNotify={onNotify}
                          />
                          <div className="f2">
                            <input
                              type="text"
                              placeholder="Alt text"
                              value={block.alt || ""}
                              onChange={(e) =>
                                updateBlock(idx, { alt: e.target.value })
                              }
                            />
                            <input
                              type="text"
                              placeholder="Caption (optional)"
                              value={block.caption || ""}
                              onChange={(e) =>
                                updateBlock(idx, { caption: e.target.value })
                              }
                            />
                          </div>
                        </div>
                      )}

                      {block.type === "slideshow" && (
                        <div style={{ display: "grid", gap: "10px" }}>
                          {(block.images || []).map((slide, sIdx) => (
                            <div
                              key={sIdx}
                              style={{
                                display: "grid",
                                gap: "6px",
                                padding: "10px",
                                border: "1px solid var(--line)",
                                borderRadius: "8px",
                                background: "var(--paper)",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <small className="muted">
                                  Slide #{sIdx + 1}
                                </small>
                                <button
                                  type="button"
                                  className="adm-icon-btn danger"
                                  onClick={() => {
                                    const nextImgs = (
                                      block.images || []
                                    ).filter((_, j) => j !== sIdx);
                                    updateBlock(idx, { images: nextImgs });
                                  }}
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                              <ImageUploadField
                                value={slide.src || ""}
                                onChange={(url) => {
                                  const nextImgs = [...(block.images || [])];
                                  nextImgs[sIdx] = {
                                    ...nextImgs[sIdx],
                                    src: url,
                                  };
                                  updateBlock(idx, { images: nextImgs });
                                }}
                                onNotify={onNotify}
                              />
                              <div className="f2">
                                <input
                                  type="text"
                                  placeholder="Alt text"
                                  value={slide.alt || ""}
                                  onChange={(e) => {
                                    const nextImgs = [...(block.images || [])];
                                    nextImgs[sIdx] = {
                                      ...nextImgs[sIdx],
                                      alt: e.target.value,
                                    };
                                    updateBlock(idx, { images: nextImgs });
                                  }}
                                />
                                <input
                                  type="text"
                                  placeholder="Caption"
                                  value={slide.caption || ""}
                                  onChange={(e) => {
                                    const nextImgs = [...(block.images || [])];
                                    nextImgs[sIdx] = {
                                      ...nextImgs[sIdx],
                                      caption: e.target.value,
                                    };
                                    updateBlock(idx, { images: nextImgs });
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                          <div>
                            <button
                              type="button"
                              className="adm-icon-btn"
                              onClick={() =>
                                updateBlock(idx, {
                                  images: [
                                    ...(block.images || []),
                                    { src: "", alt: "", caption: "" },
                                  ],
                                })
                              }
                            >
                              <Plus size={13} /> Add Slide
                            </button>
                          </div>
                        </div>
                      )}

                      {block.type === "table" && (
                        <div style={{ display: "grid", gap: "8px" }}>
                          <div style={{ overflowX: "auto" }}>
                            <table className="adm-table">
                              <tbody>
                                {(
                                  block.tableData || [
                                    ["Header 1", "Header 2"],
                                    ["Row 1", "Row 2"],
                                  ]
                                ).map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} style={{ padding: "6px" }}>
                                        <input
                                          type="text"
                                          value={cell}
                                          style={{
                                            padding: "6px 8px",
                                            fontWeight:
                                              rIdx === 0 ? 700 : 400,
                                          }}
                                          onChange={(e) => {
                                            const td = (
                                              block.tableData || []
                                            ).map((r) => [...r]);
                                            td[rIdx][cIdx] = e.target.value;
                                            updateBlock(idx, { tableData: td });
                                          }}
                                        />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <div className="adm-actions-row">
                            <button
                              type="button"
                              className="adm-icon-btn"
                              onClick={() => {
                                const td = (block.tableData || [[]]).map(
                                  (r) => [...r]
                                );
                                const cols = td[0]?.length || 2;
                                td.push(Array(cols).fill(""));
                                updateBlock(idx, { tableData: td });
                              }}
                            >
                              + Row
                            </button>
                            <button
                              type="button"
                              className="adm-icon-btn"
                              onClick={() => {
                                const td = (block.tableData || [[]]).map(
                                  (r) => [...r, ""]
                                );
                                updateBlock(idx, { tableData: td });
                              }}
                            >
                              + Column
                            </button>
                            <button
                              type="button"
                              className="adm-icon-btn danger"
                              disabled={(block.tableData?.length || 0) <= 2}
                              onClick={() => {
                                const td = (block.tableData || []).slice(0, -1);
                                updateBlock(idx, { tableData: td });
                              }}
                            >
                              − Row
                            </button>
                          </div>
                        </div>
                      )}

                      {block.type === "divider" && (
                        <hr
                          style={{
                            border: 0,
                            borderTop: "1px solid var(--line)",
                            margin: "8px 0",
                          }}
                        />
                      )}
                    </div>

                    {insertMenuIndex === idx + 1 ? (
                      <div
                        className="adm-actions-row"
                        style={{
                          padding: "8px 12px",
                          marginTop: "6px",
                          background: "#fff",
                          border: "1px dashed var(--persimmon)",
                          borderRadius: "8px",
                        }}
                      >
                        {BLOCK_TYPES.map((bt) => (
                          <button
                            key={bt.type}
                            type="button"
                            className="adm-icon-btn"
                            onClick={() => addBlock(bt.type, idx + 1)}
                          >
                            {bt.label}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </div>

          <div
            className="adm-actions-row"
            style={{
              justifyContent: "flex-end",
              borderTop: "1px solid var(--line)",
              paddingTop: "16px",
            }}
          >
            <button
              type="button"
              className="btn btn-o"
              onClick={() => setIsFormOpen(false)}
            >
              Cancel
            </button>
            <button className="btn btn-p" type="submit" disabled={submitting}>
              {submitting ? "Saving Article..." : "Save Article"}
            </button>
          </div>
        </form>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "auto" }}>
          {loading ? (
            <div style={{ padding: "48px", textAlign: "center" }}>
              <RefreshCw size={24} className="adm-spin" />
              <p className="muted" style={{ margin: "10px 0 0" }}>
                Loading blog posts...
              </p>
            </div>
          ) : blogs.length === 0 ? (
            <div style={{ padding: "56px 24px", textAlign: "center" }}>
              <FileText
                size={34}
                style={{ color: "var(--muted)", marginBottom: "10px" }}
              />
              <p style={{ fontWeight: 700, margin: "0 0 6px" }}>
                No blog posts created yet
              </p>
              <p
                className="muted"
                style={{ margin: "0 0 16px", fontSize: ".9rem" }}
              >
                Share your first import guide, skincare insight, or update.
              </p>
              <button
                type="button"
                className="btn btn-p btn-sm"
                onClick={handleOpenNewForm}
              >
                <Plus size={15} /> Create your first article
              </button>
            </div>
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Title &amp; URL</th>
                  <th>Category</th>
                  <th>Author</th>
                  <th>Published Date</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map((blog) => {
                  const id = (blog._id || blog.id || blog.slug) as string;
                  return (
                    <tr key={id}>
                      <td>
                        <div className="adm-prod-cell">
                          <span style={{ fontSize: "1.4rem" }}>
                            {blog.icon || "🇰🇷"}
                          </span>
                          <div>
                            <b>{blog.title}</b>
                            <div
                              className="muted"
                              style={{
                                fontSize: ".78rem",
                                fontFamily: "monospace",
                              }}
                            >
                              /insights/{blog.slug}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="adm-badge">{blog.tag}</span>
                      </td>
                      <td style={{ fontSize: ".86rem" }}>
                        {blog.author?.name || "M5C Team"}
                      </td>
                      <td style={{ fontSize: ".86rem" }}>
                        {blog.publishedDate || "—"}
                      </td>
                      <td>
                        {blog.featured ? (
                          <span className="adm-pill st-in_review">
                            Featured
                          </span>
                        ) : (
                          <span className="muted" style={{ fontSize: ".82rem" }}>
                            No
                          </span>
                        )}
                      </td>
                      <td>
                        <div className="adm-actions-row">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            onClick={() => handleOpenEditForm(blog)}
                          >
                            <Pencil size={13} /> Edit
                          </button>
                          {confirmDeleteId === id ? (
                            <>
                              <button
                                type="button"
                                className="adm-icon-btn danger"
                                onClick={() => handleDelete(id)}
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                className="adm-icon-btn"
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="adm-icon-btn danger"
                              aria-label={`Delete ${blog.title}`}
                              onClick={() => setConfirmDeleteId(id)}
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </section>
  );
}
