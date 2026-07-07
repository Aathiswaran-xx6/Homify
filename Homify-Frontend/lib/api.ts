import { AuthUser, Booking, Property, PropertyPayload, RegisterPayload } from "@/lib/types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return (await response.text()) as T;
  }

  return (await response.json()) as T;
}

function withAuth(token: string) {
  return {
    Authorization: "Bearer " + token,
  };
}

export async function login(email: string, password: string): Promise<string> {
  const response = await fetch(API_BASE + "/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return handleResponse<string>(response);
}

export async function register(payload: RegisterPayload): Promise<AuthUser> {
  const response = await fetch(API_BASE + "/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleResponse<AuthUser>(response);
}

export async function getUserById(userId: number, token: string): Promise<AuthUser> {
  const response = await fetch(API_BASE + "/users/" + userId, {
    headers: {
      ...withAuth(token),
    },
  });

  return handleResponse<AuthUser>(response);
}

export async function getAllProperties(token: string): Promise<Property[]> {
  const response = await fetch(API_BASE + "/properties", {
    headers: {
      ...withAuth(token),
    },
  });

  return handleResponse<Property[]>(response);
}

export async function getOwnerProperties(ownerId: number, token: string): Promise<Property[]> {
  const response = await fetch(API_BASE + "/properties/owner/" + ownerId, {
    headers: {
      ...withAuth(token),
    },
  });

  return handleResponse<Property[]>(response);
}

export async function createProperty(payload: PropertyPayload, token: string): Promise<Property> {
  const response = await fetch(API_BASE + "/properties", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...withAuth(token),
    },
    body: JSON.stringify(payload),
  });

  return handleResponse<Property>(response);
}

export async function patchProperty(
  propertyId: number,
  payload: Partial<PropertyPayload>,
  token: string
): Promise<Property> {
  const response = await fetch(API_BASE + "/properties/" + propertyId, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...withAuth(token),
    },
    body: JSON.stringify(payload),
  });

  return handleResponse<Property>(response);
}

export async function getUserBookings(token: string): Promise<Booking[]> {
  const response = await fetch(API_BASE + "/bookings/user", {
    headers: {
      ...withAuth(token),
    },
  });

  return handleResponse<Booking[]>(response);
}

export async function getProperty(propertyId: number): Promise<Property> {
  const token = localStorage.getItem("homify_token") || "";
  const response = await fetch(API_BASE + "/properties/" + propertyId, {
    headers: {
      ...withAuth(token)
    }
  });
  return handleResponse<Property>(response);
}

export async function getOwnerBookings(token: string): Promise<Booking[]> {
  const response = await fetch(API_BASE + "/bookings/owner", {
    headers: {
      ...withAuth(token)
    }
  });
  return handleResponse<Booking[]>(response);
}

export async function approveBooking(bookingId: number, token: string): Promise<Booking> {
  const response = await fetch(API_BASE + `/bookings/${bookingId}/approve`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...withAuth(token)
    }
  });
  return handleResponse<Booking>(response);
}

export async function createBooking(payload: import('./types').BookingPayload): Promise<Booking> {
  const token = localStorage.getItem("homify_token") || "";
  const response = await fetch(API_BASE + "/bookings/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...withAuth(token)
    },
    body: JSON.stringify(payload)
  });
  return handleResponse<Booking>(response);
}
