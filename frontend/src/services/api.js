/**
 * Centralized API service for CareerPath AI.
 * Handles environment-based URL configuration and standard HTTP calls.
 */

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "https://careerpath-backend-sbob.onrender.com"
).replace(/\/+$/, "");

/**
 * Register a new user.
 */
export async function registerUser(userData) {
  const response = await fetch(`${API_BASE_URL}/api/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });
  return response;
}

/**
 * Login a user.
 */
export async function loginUser(credentials) {
  const response = await fetch(`${API_BASE_URL}/api/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });
  return response;
}

/**
 * Fetch user profile by email.
 */
export async function getUserByEmail(email) {
  const response = await fetch(
    `${API_BASE_URL}/api/user/by-email?email=${encodeURIComponent(email)}`
  );
  if (response.ok) {
    return await response.json();
  }
  return null;
}

/**
 * Save user skills & interests.
 */
export async function saveSkills(skillData, userId = null) {
  const url = userId
    ? `${API_BASE_URL}/api/skills?userId=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/api/skills`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(skillData),
  });
  return response;
}

/**
 * Get career recommendation based on skills & interests.
 */
export async function getRecommendation(skills, interests) {
  const response = await fetch(
    `${API_BASE_URL}/api/recommend?skills=${encodeURIComponent(
      skills || ""
    )}&interests=${encodeURIComponent(interests || "")}`
  );
  return response;
}

/**
 * Get user skills history by userId.
 */
export async function getUserSkills(userId) {
  const response = await fetch(`${API_BASE_URL}/api/skills/user/${userId}`);
  if (response.ok) {
    return await response.json();
  }
  return [];
}

/**
 * Get latest skill submission by userId.
 */
export async function getLatestUserSkill(userId) {
  const response = await fetch(
    `${API_BASE_URL}/api/skills/user/${userId}/latest`
  );
  if (response.ok) {
    return await response.json();
  }
  return null;
}
