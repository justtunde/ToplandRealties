import { useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "../firebase";
import logo from "../assets/topland-logo.svg";
import "./Admin.css";

const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "",
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "",
};

const emptyPropertyForm = {
  title: "",
  price: "",
  status: "available",
  description: "",
  bedrooms: 0,
  bathrooms: 0,
  squareFootage: 0,
  amenities: "",
  location: "",
  gallery: [],
  coverImage: "",
  featured: false,
};

const emptyAgentForm = {
  name: "",
  phone: "",
  email: "",
  photo: "",
  company: "",
};

function Admin() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [notice, setNotice] = useState(null);
  const [activeTab, setActiveTab] = useState("properties");
  const [listings, setListings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [agentInfo, setAgentInfo] = useState(emptyAgentForm);
  const [propertyForm, setPropertyForm] = useState(emptyPropertyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !user) return;

    const propertiesQuery = query(
      collection(db, "properties"),
      orderBy("createdAt", "desc"),
    );
    const unsubscribeProperties = onSnapshot(propertiesQuery, (snapshot) => {
      setListings(
        snapshot.docs.map((docSnapshot) => ({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        })),
      );
    });

    const inquiriesQuery = query(
      collection(db, "inquiries"),
      orderBy("createdAt", "desc"),
    );
    const unsubscribeInquiries = onSnapshot(inquiriesQuery, (snapshot) => {
      setInquiries(
        snapshot.docs.map((docSnapshot) => ({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        })),
      );
    });

    const fetchAgent = async () => {
      const ref = doc(db, "settings", "agent");
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setAgentInfo({ ...emptyAgentForm, ...snap.data() });
      }
    };

    fetchAgent();

    return () => {
      unsubscribeProperties();
      unsubscribeInquiries();
    };
  }, [user]);

  const showNotice = (type, text) => {
    setNotice({ type, text });
    window.clearTimeout(showNotice.timeoutId);
    showNotice.timeoutId = window.setTimeout(() => setNotice(null), 4000);
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      setLoginError("Email and password are required.");
      return;
    }

    try {
      setLoginError("");
      await signInWithEmailAndPassword(
        auth,
        loginForm.email.trim(),
        loginForm.password,
      );
      showNotice("success", "Signed in successfully.");
    } catch {
      setLoginError("We couldn’t sign you in. Check your email and password.");
      showNotice("error", "Couldn’t sign in. Check the email and password.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    showNotice("success", "You have signed out.");
  };

  const openCloudinaryWidget = () => {
    if (!cloudinaryConfig.cloudName || !cloudinaryConfig.uploadPreset) {
      showNotice(
        "error",
        "Add your Cloudinary details in the environment variables first.",
      );
      return;
    }

    const openWidget = () => {
      const widget = window.cloudinary.createUploadWidget(
        {
          cloudName: cloudinaryConfig.cloudName,
          uploadPreset: cloudinaryConfig.uploadPreset,
          sources: ["local", "url", "camera"],
          multiple: true,
          maxFiles: 10,
          resourceType: "image",
          clientAllowedFormats: ["jpg", "jpeg", "png", "webp"],
          styles: {
            palette: {
              window: "#102848",
              sourceBg: "#f5f7fb",
              windowBorder: "#d9a349",
              tabIcon: "#d9a349",
              inactiveTabIcon: "#536884",
              menuIcons: "#203a5a",
              link: "#d9a349",
              action: "#d9a349",
              inProgress: "#d9a349",
              complete: "#2ba67a",
              error: "#d9424d",
              text: "#173153",
            },
          },
        },
        (error, result) => {
          if (error) {
            showNotice(
              "error",
              "Couldn’t upload the photos. Please try again.",
            );
            return;
          }

          if (result?.event === "success") {
            const uploadedImage = {
              url: result.info?.secure_url || result.info?.url,
              name: result.info?.original_filename || "uploaded-image",
            };

            if (uploadedImage.url) {
              setPropertyForm((current) => {
                const nextGallery = [...(current.gallery || []), uploadedImage];
                return {
                  ...current,
                  gallery: nextGallery,
                  coverImage: current.coverImage || uploadedImage.url,
                };
              });
              showNotice("success", "Photo added to the gallery.");
            }
          }
        },
      );

      widget.open();
    };

    if (window.cloudinary) {
      openWidget();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://upload-widget.cloudinary.com/global/all.js";
    script.async = true;
    script.onload = openWidget;
    document.body.appendChild(script);
  };

  const resetPropertyForm = () => {
    setPropertyForm(emptyPropertyForm);
    setEditingId(null);
  };

  const handleSubmitProperty = async (event) => {
    event.preventDefault();

    if (!propertyForm.title || !propertyForm.location) {
      showNotice("error", "Please add a title and location before saving.");
      return;
    }

    setSaving(true);

    try {
      const safeAmenities = propertyForm.amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      const propertyId = editingId || doc(collection(db, "properties")).id;
      const gallery = [...(propertyForm.gallery || [])];
      const coverImage = propertyForm.coverImage || gallery[0]?.url || "";

      const payload = {
        title: propertyForm.title,
        price: propertyForm.price,
        status: propertyForm.status,
        description: propertyForm.description,
        bedrooms: Number(propertyForm.bedrooms || 0),
        bathrooms: Number(propertyForm.bathrooms || 0),
        squareFootage: Number(propertyForm.squareFootage || 0),
        amenities: safeAmenities,
        location: propertyForm.location,
        gallery,
        coverImage,
        featured: Boolean(propertyForm.featured),
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, "properties", editingId), payload);
      } else {
        await setDoc(doc(db, "properties", propertyId), {
          ...payload,
          createdAt: serverTimestamp(),
        });
      }

      resetPropertyForm();
      showNotice(
        "success",
        editingId ? "Listing saved." : "New listing saved.",
      );
    } catch {
      showNotice(
        "error",
        "Couldn’t save the listing. Check your internet connection and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEditProperty = (listing) => {
    setEditingId(listing.id);
    setPropertyForm({
      title: listing.title || "",
      price: listing.price || "",
      status: listing.status || "available",
      description: listing.description || "",
      bedrooms: listing.bedrooms || 0,
      bathrooms: listing.bathrooms || 0,
      squareFootage: listing.squareFootage || 0,
      amenities: Array.isArray(listing.amenities)
        ? listing.amenities.join(", ")
        : "",
      location: listing.location || "",
      gallery: listing.gallery || [],
      coverImage:
        listing.coverImage ||
        (listing.gallery && listing.gallery[0]?.url) ||
        "",
      featured: Boolean(listing.featured),
    });
    setActiveTab("properties");
  };

  const handleDeleteProperty = async (listing) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete this listing?`,
    );
    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "properties", listing.id));
      showNotice("success", "Listing deleted.");
    } catch {
      showNotice("error", "Couldn’t delete the listing. Please try again.");
    }
  };

  const handleRemoveGalleryImage = (index) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this image?",
    );
    if (!confirmed) return;

    setPropertyForm((current) => {
      const gallery = [...(current.gallery || [])];
      const [removed] = gallery.splice(index, 1);
      const nextCover =
        current.coverImage === removed?.url
          ? gallery[0]?.url || ""
          : current.coverImage;
      return { ...current, gallery, coverImage: nextCover };
    });
    showNotice("success", "Image removed.");
  };

  const moveGalleryImage = (index, direction) => {
    const gallery = [...propertyForm.gallery];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= gallery.length) return;

    const temp = gallery[index];
    gallery[index] = gallery[targetIndex];
    gallery[targetIndex] = temp;

    setPropertyForm((current) => ({ ...current, gallery }));
  };

  const handleToggleStatus = async (id, nextStatus) => {
    const confirmed = window.confirm(`Mark this listing as ${nextStatus}?`);
    if (!confirmed) return;

    try {
      await updateDoc(doc(db, "properties", id), { status: nextStatus });
      showNotice("success", `Listing marked as ${nextStatus}.`);
    } catch {
      showNotice(
        "error",
        "Couldn’t update the status. Check your connection and try again.",
      );
    }
  };

  const handleToggleFeatured = async (id, currentValue) => {
    const confirmed = window.confirm(
      currentValue
        ? "Remove this listing from the homepage?"
        : "Show this listing on the homepage?",
    );
    if (!confirmed) return;

    try {
      await updateDoc(doc(db, "properties", id), { featured: !currentValue });
      showNotice(
        "success",
        currentValue ? "Removed from homepage." : "Added to homepage.",
      );
    } catch {
      showNotice("error", "Couldn’t update the homepage setting.");
    }
  };

  const handleInquiryStatus = async (id, status) => {
    const confirmed = window.confirm(
      status === "closed"
        ? "Close this inquiry?"
        : "Mark this inquiry as contacted?",
    );
    if (!confirmed) return;

    try {
      await updateDoc(doc(db, "inquiries", id), { status });
      showNotice(
        "success",
        status === "closed"
          ? "Inquiry closed."
          : "Inquiry marked as contacted.",
      );
    } catch {
      showNotice("error", "Couldn’t update this inquiry.");
    }
  };

  const handleAgentSave = async (event) => {
    event.preventDefault();
    try {
      await setDoc(
        doc(db, "settings", "agent"),
        { ...agentInfo },
        { merge: true },
      );
      showNotice("success", "Agent details saved.");
    } catch {
      showNotice("error", "Couldn’t save the agent details.");
    }
  };

  const totalFeatured = useMemo(
    () => listings.filter((listing) => listing.featured).length,
    [listings],
  );

  if (!isFirebaseConfigured) {
    return (
      <div className="admin-page">
        <div className="admin-shell admin-card admin-auth">
          <img
            src={logo}
            alt="Topland Realties Limited"
            className="admin-auth__logo"
          />
          <h1 className="admin-auth__title">Setup required</h1>
          <p className="admin-auth__subtitle">
            Add your Firebase settings and Cloudinary settings in the
            environment variables before continuing.
          </p>
          <div className="admin-form">
            <div className="admin-field">
              <label>Environment variables</label>
              <textarea
                readOnly
                value={
                  "VITE_FIREBASE_API_KEY=\nVITE_FIREBASE_AUTH_DOMAIN=\nVITE_FIREBASE_PROJECT_ID=\nVITE_FIREBASE_STORAGE_BUCKET=\nVITE_FIREBASE_MESSAGING_SENDER_ID=\nVITE_FIREBASE_APP_ID=\n\nVITE_CLOUDINARY_CLOUD_NAME=\nVITE_CLOUDINARY_UPLOAD_PRESET="
                }
              />
            </div>
            <button
              className="admin-button"
              type="button"
              onClick={() => window.location.reload()}
            >
              Refresh settings
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="admin-page">
        <div className="admin-shell admin-card admin-auth">
          <div className="admin-spinner" style={{ margin: "0 auto 12px" }} />
          <p className="admin-auth__subtitle">Checking your access…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="admin-page">
        <div className="admin-shell admin-card admin-auth">
          <img
            src={logo}
            alt="Topland Realties Limited"
            className="admin-auth__logo"
          />
          <h1 className="admin-auth__title">Admin login</h1>
          <p className="admin-auth__subtitle">
            Use the email and password for your Firebase admin account.
          </p>

          <form className="admin-form" onSubmit={handleLogin}>
            <div className="admin-field">
              <label htmlFor="admin-email">Email</label>
              <input
                id="admin-email"
                type="email"
                value={loginForm.email}
                onChange={(event) =>
                  setLoginForm({ ...loginForm, email: event.target.value })
                }
                placeholder="admin@yourcompany.com"
              />
            </div>
            <div className="admin-field">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                value={loginForm.password}
                onChange={(event) =>
                  setLoginForm({ ...loginForm, password: event.target.value })
                }
                placeholder="••••••••"
              />
            </div>

            {loginError && <p style={{ color: "#b42318" }}>{loginError}</p>}
            <button className="admin-button" type="submit">
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-shell">
        {notice && (
          <div
            className={`admin-notice admin-notice--${notice.type}`}
            role="status"
          >
            {notice.text}
          </div>
        )}

        <header className="admin-header">
          <div className="admin-header__titles">
            <h1>Topland Admin</h1>
            <p>Manage listings, inquiries, and agent details.</p>
          </div>
          <button
            className="admin-secondary"
            type="button"
            onClick={handleLogout}
          >
            Log out
          </button>
        </header>

        <div className="admin-tabs">
          {[
            { key: "properties", label: `Listings (${listings.length})` },
            { key: "inquiries", label: `Inquiries (${inquiries.length})` },
            { key: "agent", label: "Agent info" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`admin-tab ${activeTab === tab.key ? "admin-tab--active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="admin-grid">
          <section className="admin-card admin-panel">
            <div className="admin-panel__header">
              <h2>
                {activeTab === "properties"
                  ? "Listings"
                  : activeTab === "inquiries"
                    ? "Inbox"
                    : "Agent profile"}
              </h2>
              {activeTab === "properties" && (
                <button
                  className="admin-button"
                  type="button"
                  onClick={() => resetPropertyForm()}
                >
                  New listing
                </button>
              )}
            </div>

            {activeTab === "properties" && (
              <>
                <form className="admin-form" onSubmit={handleSubmitProperty}>
                  <div className="admin-form__row">
                    <div className="admin-field">
                      <label htmlFor="title">Title</label>
                      <input
                        id="title"
                        value={propertyForm.title}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            title: event.target.value,
                          })
                        }
                        placeholder="2 Bedroom apartment in Lekki"
                      />
                    </div>
                    <div className="admin-field">
                      <label htmlFor="price">Price</label>
                      <input
                        id="price"
                        value={propertyForm.price}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            price: event.target.value,
                          })
                        }
                        placeholder="₦25,000,000"
                      />
                    </div>
                  </div>

                  <div className="admin-form__row">
                    <div className="admin-field">
                      <label htmlFor="status">Status</label>
                      <select
                        id="status"
                        value={propertyForm.status}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            status: event.target.value,
                          })
                        }
                      >
                        <option value="available">Available</option>
                        <option value="pending">Pending</option>
                        <option value="sold">Sold</option>
                      </select>
                    </div>
                    <div className="admin-field">
                      <label htmlFor="featured">Show on Homepage</label>
                      <select
                        id="featured"
                        value={String(propertyForm.featured)}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            featured: event.target.value === "true",
                          })
                        }
                      >
                        <option value="false">No</option>
                        <option value="true">Yes</option>
                      </select>
                    </div>
                  </div>

                  <div className="admin-form__row">
                    <div className="admin-field">
                      <label htmlFor="bedrooms">Bedrooms</label>
                      <input
                        id="bedrooms"
                        type="number"
                        min="0"
                        value={propertyForm.bedrooms}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            bedrooms: Number(event.target.value),
                          })
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label htmlFor="bathrooms">Bathrooms</label>
                      <input
                        id="bathrooms"
                        type="number"
                        min="0"
                        value={propertyForm.bathrooms}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            bathrooms: Number(event.target.value),
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="admin-form__row">
                    <div className="admin-field">
                      <label htmlFor="squareFootage">Square footage</label>
                      <input
                        id="squareFootage"
                        type="number"
                        min="0"
                        value={propertyForm.squareFootage}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            squareFootage: Number(event.target.value),
                          })
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label htmlFor="location">Location</label>
                      <input
                        id="location"
                        value={propertyForm.location}
                        onChange={(event) =>
                          setPropertyForm({
                            ...propertyForm,
                            location: event.target.value,
                          })
                        }
                        placeholder="Lekki, Lagos"
                      />
                    </div>
                  </div>

                  <div className="admin-field">
                    <label htmlFor="amenities">Amenities</label>
                    <input
                      id="amenities"
                      value={propertyForm.amenities}
                      onChange={(event) =>
                        setPropertyForm({
                          ...propertyForm,
                          amenities: event.target.value,
                        })
                      }
                      placeholder="Pool, gym, parking, security"
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="description">Description</label>
                    <textarea
                      id="description"
                      value={propertyForm.description}
                      onChange={(event) =>
                        setPropertyForm({
                          ...propertyForm,
                          description: event.target.value,
                        })
                      }
                      placeholder="Describe the property"
                    />
                  </div>

                  <div className="admin-field">
                    <button
                      className="admin-secondary"
                      type="button"
                      onClick={openCloudinaryWidget}
                    >
                      Add photos
                    </button>
                  </div>

                  {propertyForm.gallery?.length > 0 && (
                    <div className="admin-gallery">
                      <div className="admin-gallery__grid">
                        {propertyForm.gallery.map((image, index) => (
                          <div
                            key={`${image.url}-${index}`}
                            className={`admin-gallery__item ${propertyForm.coverImage === image.url ? "admin-gallery__item--cover" : ""}`}
                          >
                            <img src={image.url} alt={`gallery-${index}`} />
                            <div className="admin-gallery__controls">
                              <button
                                className="admin-secondary"
                                type="button"
                                onClick={() => moveGalleryImage(index, -1)}
                              >
                                &larr;
                              </button>
                              <button
                                className="admin-secondary"
                                type="button"
                                onClick={() => moveGalleryImage(index, 1)}
                              >
                                &rarr;
                              </button>
                              <button
                                className="admin-secondary"
                                type="button"
                                onClick={() =>
                                  setPropertyForm({
                                    ...propertyForm,
                                    coverImage: image.url,
                                  })
                                }
                              >
                                Cover
                              </button>
                              <button
                                className="admin-danger"
                                type="button"
                                onClick={() => handleRemoveGalleryImage(index)}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="admin-agent-actions">
                    <button
                      className="admin-button"
                      type="submit"
                      disabled={saving}
                    >
                      {saving
                        ? "Saving…"
                        : editingId
                          ? "Save changes"
                          : "Save listing"}
                    </button>
                    {editingId && (
                      <button
                        className="admin-secondary"
                        type="button"
                        onClick={resetPropertyForm}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                <div className="admin-list" style={{ marginTop: 24 }}>
                  {listings.map((listing) => (
                    <div key={listing.id} className="admin-listing-item">
                      <div className="admin-listing-item__top">
                        <img
                          className="admin-listing-item__thumb"
                          src={
                            listing.coverImage ||
                            listing.gallery?.[0]?.url ||
                            "https://placehold.co/600x400/edf2f8/24344d?text=Property"
                          }
                          alt={listing.title}
                        />
                        <div className="admin-listing-item__details">
                          <h3>{listing.title}</h3>
                          <div className="admin-listing-item__meta">
                            <span
                              className={`admin-pill admin-pill--${listing.status || "available"}`}
                            >
                              {listing.status || "available"}
                            </span>
                            {listing.featured && (
                              <span className="admin-pill admin-pill--featured">
                                Featured
                              </span>
                            )}
                            <span>{listing.location}</span>
                          </div>
                          <p>{listing.price}</p>
                        </div>
                      </div>

                      <div className="admin-listing-item__actions">
                        <select
                          className="admin-inline-select"
                          value={listing.status || "available"}
                          onChange={(event) =>
                            handleToggleStatus(listing.id, event.target.value)
                          }
                        >
                          <option value="available">Available</option>
                          <option value="pending">Pending</option>
                          <option value="sold">Sold</option>
                        </select>
                        <button
                          className="admin-secondary"
                          type="button"
                          onClick={() =>
                            handleToggleFeatured(listing.id, listing.featured)
                          }
                        >
                          {listing.featured
                            ? "Remove from homepage"
                            : "Show on homepage"}
                        </button>
                        <button
                          className="admin-secondary"
                          type="button"
                          onClick={() => handleEditProperty(listing)}
                        >
                          Edit
                        </button>
                        <button
                          className="admin-danger"
                          type="button"
                          onClick={() => handleDeleteProperty(listing)}
                        >
                          Delete listing
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === "inquiries" && (
              <div className="admin-list">
                {inquiries.map((item) => (
                  <div key={item.id} className="admin-inquiry-item">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 12,
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <h3>{item.name}</h3>
                        <p>
                          {item.email} • {item.phone}
                        </p>
                      </div>
                      <span
                        className={`admin-pill admin-pill--${item.status === "closed" ? "sold" : item.status === "contacted" ? "featured" : "pending"}`}
                      >
                        {item.status || "new"}
                      </span>
                    </div>

                    <p>
                      <strong>Property:</strong>{" "}
                      {item.propertyTitle || "General inquiry"}
                    </p>
                    <p>{item.message}</p>
                    <small>
                      {item.createdAt?.toDate
                        ? item.createdAt.toDate().toLocaleString()
                        : "Just now"}
                    </small>

                    <div className="admin-inquiry-item__actions">
                      <button
                        className="admin-secondary"
                        type="button"
                        onClick={() =>
                          handleInquiryStatus(item.id, "contacted")
                        }
                      >
                        Mark as contacted
                      </button>
                      <button
                        className="admin-danger"
                        type="button"
                        onClick={() => handleInquiryStatus(item.id, "closed")}
                      >
                        Close inquiry
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "agent" && (
              <form className="admin-form" onSubmit={handleAgentSave}>
                <div className="admin-form__row">
                  <div className="admin-field">
                    <label htmlFor="agent-name">Agent name</label>
                    <input
                      id="agent-name"
                      value={agentInfo.name}
                      onChange={(event) =>
                        setAgentInfo({ ...agentInfo, name: event.target.value })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="agent-company">Company</label>
                    <input
                      id="agent-company"
                      value={agentInfo.company}
                      onChange={(event) =>
                        setAgentInfo({
                          ...agentInfo,
                          company: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="admin-form__row">
                  <div className="admin-field">
                    <label htmlFor="agent-phone">Phone</label>
                    <input
                      id="agent-phone"
                      value={agentInfo.phone}
                      onChange={(event) =>
                        setAgentInfo({
                          ...agentInfo,
                          phone: event.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="agent-email">Email</label>
                    <input
                      id="agent-email"
                      type="email"
                      value={agentInfo.email}
                      onChange={(event) =>
                        setAgentInfo({
                          ...agentInfo,
                          email: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="admin-field">
                  <label htmlFor="agent-photo">Photo URL</label>
                  <input
                    id="agent-photo"
                    value={agentInfo.photo}
                    onChange={(event) =>
                      setAgentInfo({ ...agentInfo, photo: event.target.value })
                    }
                    placeholder="https://..."
                  />
                </div>
                <button className="admin-button" type="submit">
                  Save changes
                </button>
              </form>
            )}
          </section>

          <aside className="admin-card admin-panel">
            <div className="admin-panel__header">
              <h2>Overview</h2>
            </div>
            <div className="admin-list">
              <div className="admin-agent-item">
                <h3>Total listings</h3>
                <p style={{ fontSize: "2rem", fontWeight: 700 }}>
                  {listings.length}
                </p>
              </div>
              <div className="admin-agent-item">
                <h3>Featured</h3>
                <p style={{ fontSize: "2rem", fontWeight: 700 }}>
                  {totalFeatured}
                </p>
              </div>
              <div className="admin-agent-item">
                <h3>Unread inquiries</h3>
                <p style={{ fontSize: "2rem", fontWeight: 700 }}>
                  {inquiries.filter((item) => item.status !== "closed").length}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Admin;
