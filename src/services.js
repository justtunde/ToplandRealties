// ============================================================
// SERVICE FUNCTIONS — ToplandRealties
// ============================================================
// These functions fetch data from Firestore when Firebase is configured.
// When Firebase is NOT configured (placeholder keys), they fall back
// to the local placeholder data so the site works out of the box.
//
// TODO: Backend Developer - Replace mock fallbacks with real API calls.
// ============================================================

import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import {
  properties as placeholderProperties,
  companyStats,
  testimonials,
  blogPosts,
  agents,
  locations,
  propertyTypes,
  propertyStatuses,
  propertySizes,
} from "./data/properties";

// ============================================================
// PROPERTY SERVICES
// ============================================================

/**
 * Fetch all properties from Firestore, or fall back to placeholder data.
 * Returns an array of property objects.
 */
export async function fetchAllProperties() {
  if (!isFirebaseConfigured) {
    // Simulate network delay for realistic loading states
    await new Promise((resolve) => setTimeout(resolve, 800));
    return placeholderProperties;
  }

  try {
    const q = query(collection(db, "properties"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching properties:", error);
    return placeholderProperties;
  }
}

/**
 * Fetch a single property by its ID from Firestore, or fall back to placeholder data.
 * @param {string} id - The property ID
 * Returns a property object or null if not found.
 */
export async function fetchPropertyById(id) {
  if (!isFirebaseConfigured) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return placeholderProperties.find((p) => p.id === id) || null;
  }

  try {
    const docRef = doc(db, "properties", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching property:", error);
    return placeholderProperties.find((p) => p.id === id) || null;
  }
}

// ============================================================
// INQUIRY / CONTACT SERVICES
// ============================================================

/**
 * Submit a contact/inquiry form to the Firestore "inquiries" collection.
 * @param {Object} data - { name, email, phone, message, propertyId?, propertyTitle? }
 * Returns true on success, false on failure.
 */
export async function submitInquiry(data) {
  if (!isFirebaseConfigured) {
    // Simulate submission when Firebase is not configured
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Inquiry submitted (demo mode):", data);
    return true;
  }

  try {
    await addDoc(collection(db, "inquiries"), {
      ...data,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error("Error submitting inquiry:", error);
    return false;
  }
}

// ============================================================
// STATS / CMS SERVICES
// ============================================================

/**
 * Fetch company statistics for the About page.
 * TODO: Replace with fetch('/api/stats') or a Firestore/CMS query.
 */
export async function fetchStats() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return companyStats;
}

/**
 * Fetch testimonials/reviews.
 * TODO: Replace with fetch('/api/testimonials') or a Firestore/CMS query.
 */
export async function fetchTestimonials() {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return testimonials;
}

/**
 * Fetch blog posts for the Blog section.
 * TODO: Replace with fetch('/api/blog') or a Firestore/CMS query.
 */
export async function fetchBlogPosts() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return blogPosts;
}

/**
 * Fetch agents/team members.
 * TODO: Replace with fetch('/api/agents') or a Firestore/CMS query.
 */
export async function fetchAgents() {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return agents;
}

/**
 * Fetch search taxonomy options (locations, types, statuses, sizes).
 * TODO: Replace with fetch('/api/taxonomies') or a Firestore/CMS query.
 */
export async function fetchTaxonomies() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return {
    locations,
    propertyTypes,
    propertyStatuses,
    propertySizes,
  };
}

// ============================================================
// NEWSLETTER SERVICE
// ============================================================

/**
 * Submit a newsletter subscription email.
 * @param {string} email
 * TODO: Replace with a POST to '/api/newsletter' or Mailchimp/ConvertKit integration.
 */
export async function subscribeNewsletter(email) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.log("Subscribed to newsletter (demo mode):", email);
  return true;
}
