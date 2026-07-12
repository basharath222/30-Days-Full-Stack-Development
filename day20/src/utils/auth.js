const USERS_KEY = "savory_haven_users";
const SESSION_KEY = "savory_haven_session";
const RESERVATIONS_KEY = "savory_haven_reservations";

export function getUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email) {
  const normalized = email.trim().toLowerCase();
  return getUsers().find((user) => user.email === normalized);
}

export function accountExists(email) {
  return Boolean(findUserByEmail(email));
}

function notifyAuthChange() {
  window.dispatchEvent(new Event("auth-change"));
}

export function signup({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedName = name.trim();

  if (!trimmedName || !normalizedEmail || !password) {
    return { success: false, message: "All fields are required." };
  }

  if (password.length < 6) {
    return { success: false, message: "Password must be at least 6 characters." };
  }

  if (accountExists(normalizedEmail)) {
    return {
      success: false,
      message: "Account already exists. Please login with your credentials.",
      redirectToLogin: true,
    };
  }

  const users = getUsers();
  users.push({
    name: trimmedName,
    email: normalizedEmail,
    password,
    createdAt: new Date().toISOString(),
  });
  saveUsers(users);

  return {
    success: true,
    message: "Account created successfully! Please login to continue.",
  };
}

export function login({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return { success: false, message: "Email and password are required." };
  }

  const user = findUserByEmail(normalizedEmail);

  if (!user) {
    return {
      success: false,
      message: "Account not found, go to signup",
      redirectToSignup: true,
    };
  }

  if (user.password !== password) {
    return { success: false, message: "Invalid password. Please try again." };
  }

  const session = { name: user.name, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  notifyAuthChange();

  return { success: true, message: "Login successful!", user: session };
}

export function getSession() {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  return Boolean(getSession());
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
  notifyAuthChange();
}

export function getReservations() {
  try {
    const data = localStorage.getItem(RESERVATIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveReservations(reservations) {
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
}

export function addReservation(reservation) {
  const reservations = getReservations();
  const entry = {
    id: Date.now(),
    ...reservation,
    email: reservation.email.trim().toLowerCase(),
    createdAt: new Date().toISOString(),
  };
  reservations.push(entry);
  saveReservations(reservations);
  return entry;
}

export function getUserReservations(email) {
  const normalized = email.trim().toLowerCase();
  return getReservations().filter((item) => item.email === normalized);
}
