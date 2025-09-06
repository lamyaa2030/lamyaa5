const KEY = "cinestream_user";

export const User = {
  async me() {
    const raw = localStorage.getItem(KEY);
    if (!raw) throw new Error("not-authenticated");
    return JSON.parse(raw);
  },
  async loginWithEmailPassword(email, password) {
    // بدون باك-إند: نتحقق فقط أن الحقول غير فاضية + شكل الإيميل
    const okEmail = /\S+@\S+\.\S+/.test(email);
    const okPass = (password || "").length >= 6;
    if (!okEmail) throw new Error("Invalid email format");
    if (!okPass) throw new Error("Password must be at least 6 characters");
    const user = { id: "local-1", email, full_name: email.split("@")[0] };
    localStorage.setItem(KEY, JSON.stringify(user));
    return user;
  },
  async logout() {
    localStorage.removeItem(KEY);
  }
};
