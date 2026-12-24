const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const parseResponse = async (response) => {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Unexpected response from server.");
  }

  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || `Request failed (${response.status})`);
  }

  return payload;
};

export const getRegistrations = async () => {
  const response = await fetch(`${API_BASE_URL}/registrations`);
  const payload = await parseResponse(response);
  return payload.data || [];
};

export const createRegistration = async (registrationData) => {
  const response = await fetch(`${API_BASE_URL}/registrations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(registrationData),
  });
  const payload = await parseResponse(response);
  return payload.data;
};
