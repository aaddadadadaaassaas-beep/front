import { useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Card } from "./components/ui/card";
import { Monitor } from "lucide-react";
import backgroundImage from "figma:asset/b920cf1f45b4ed3828654a8fe787320e976d9369.png";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-bottom bg-no-repeat scale-110"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-start pl-16 md:pl-20 lg:pl-24">
        <div className="w-full max-w-sm">
          {/* Glass Card with Perfect Styling */}
          <div className="bg-slate-900/80 backdrop-blur-xl border border-cyan-400/40 rounded-2xl p-8 shadow-2xl shadow-cyan-500/20 relative">
            {/* Glow Effect Border */}
            <div className="absolute inset-0 rounded-2xl border border-cyan-400/60 shadow-[0_0_30px_rgba(6,182,212,0.3),inset_0_0_30px_rgba(6,182,212,0.1)]"></div>

            <div className="relative z-10 space-y-8">
              {/* Header with Icon */}
              <div className="text-center space-y-6">
                <div className="mx-auto w-16 h-16 bg-cyan-400/10 rounded-xl flex items-center justify-center border border-cyan-400/30 shadow-lg shadow-cyan-400/30">
                  <Monitor className="w-8 h-8 text-cyan-400" />
                </div>

                <div className="space-y-3">
                  <h1 className="text-white text-2xl tracking-wide">
                    HelpDesk Login
                  </h1>
                  <p className="text-gray-300 text-sm">
                    Acesse o sistema de gerenciamento de tickets
                  </p>
                </div>
              </div>

              {/* Login Form */}
              <form
                onSubmit={handleLogin}
                className="space-y-6"
              >
                {/* Email Field */}
                <div className="space-y-3">
                  <Label
                    htmlFor="email"
                    className="text-white text-sm"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-gray-700/50 border-gray-600/50 text-white placeholder:text-gray-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 h-12 rounded-lg"
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-3">
                  <Label
                    htmlFor="password"
                    className="text-white text-sm"
                  >
                    Senha
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    className="bg-gray-700/50 border-gray-600/50 text-white placeholder:text-gray-400 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 h-12 rounded-lg"
                    required
                  />
                </div>

                {/* Login Button */}
                <Button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white h-12 rounded-lg transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50"
                >
                  Entrar
                </Button>
              </form>

              {/* Footer Links */}
              <div className="text-center pt-4">
                <button className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">
                  Não tem uma conta? Cadastre-se
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}