import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Music } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Login = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const roleParam = searchParams.get("role") as "user" | "admin" | null;
  const [selectedRole, setSelectedRole] = useState<"user" | "admin">(roleParam || "user");

  useEffect(() => {
    if (roleParam) {
      setSelectedRole(roleParam);
    }
  }, [roleParam]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - in production, validate credentials
    const name = email.split("@")[0];
    login(selectedRole, name);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero px-4">
      <div className="w-full max-w-md bg-card rounded-2xl shadow-card p-8 animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-gold p-3 rounded-lg shadow-glow-gold mb-4">
            <Music className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-muted-foreground mt-2">Login to SoundSphere</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex gap-4 mb-6">
            <Button
              type="button"
              variant={selectedRole === "user" ? "default" : "outline"}
              onClick={() => setSelectedRole("user")}
              className="flex-1"
            >
              User Login
            </Button>
            <Button
              type="button"
              variant={selectedRole === "admin" ? "default" : "outline"}
              onClick={() => setSelectedRole("admin")}
              className="flex-1"
            >
              Admin Login
            </Button>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Login as {selectedRole === "admin" ? "Admin" : "User"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="text-secondary hover:underline font-medium">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
