import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Film, LogOut, User, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User as UserEntity } from "@/entities/User";

export default function Layout({ children }) {
  const [user, setUser] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);

  // login form
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    (async () => {
      try {
        const me = await UserEntity.me();
        setUser(me);
      } catch {
        setUser(null);
      }
      setIsLoading(false);
    })();
  }, []);

  const handleLogin = async (e) => {
    e?.preventDefault();
    setError("");
    try {
      const u = await UserEntity.loginWithEmailPassword(email, password);
      setUser(u);
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  const handleLogout = async () => {
    await UserEntity.logout();
    setUser(null);
    setEmail("");
    setPassword("");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400"></div>
      </div>
    );
  }

  // شاشة تسجيل الدخول (فرونت فقط)
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center p-4 relative overflow-hidden">
        {/* خلفية دوائر */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <form
          onSubmit={handleLogin}
          className="relative z-10 w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl"
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Film className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white text-center mb-1">Sign in</h1>
          <p className="text-center text-gray-400 mb-6">Use your email and password</p>

          {error && (
            <div className="mb-4 text-sm text-red-300 bg-red-500/10 border border-red-400/30 rounded-md p-2">
              {error}
            </div>
          )}

          <label className="block mb-3">
            <span className="text-sm text-gray-300 mb-1 block">Email</span>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9 w-full"
                required
              />
            </div>
          </label>

          <label className="block mb-6">
            <span className="text-sm text-gray-300 mb-1 block">Password</span>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9 w-full"
                required
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">Minimum 6 characters</p>
          </label>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
          >
            Sign In
          </Button>
        </form>
      </div>
    );
  }

  // بعد الدخول
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      <header className="sticky top-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link
              to={createPageUrl("Movies")}
              className="flex items-center gap-3 text-2xl font-bold text-white hover:text-purple-400 transition-colors"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Film className="w-6 h-6 text-white" />
              </div>
              CineStream
            </Link>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-300">
                <User className="w-5 h-5" />
                <span>{user.full_name || user.email}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-gray-300 hover:text-white hover:bg-white/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-screen">{children}</main>
    </div>
  );
}
