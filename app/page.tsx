"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Terminal,
  Zap,
  Shield,
  Layers,
  Github,
  Twitter,
  ArrowRight,
  Copy,
  Check,
  Star,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background bubbles */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent/10 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-primary/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-accent/10 rounded-full blur-md animate-bounce delay-500"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-primary/10 rounded-full blur-xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <a href="/">
              <img
                src="/o3-logo.png"
                alt="O3 Logo"
                className="w-8 h-8 object-contain bg-primary"
              />
            </a>
            <span className=" text-lg font-bold tracking-tight">
              create-o3-app
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#features"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#stack"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Stack
            </a>
            <a
              href="#comparison"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              vs T3
            </a>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-transparent"
              onClick={() =>
                window.open(
                  "https://github.com/Tony-ArtZ/create-o3-app",
                  "_blank"
                )
              }
            >
              <Github className="w-4 h-4" />
              GitHub
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-2 text-sm font-medium"
          >
            🫧 The bleeding-edge cousin of T3 Stack
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            create-o3-app
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            While T3 preaches{" "}
            <span className="text-foreground font-semibold">
              "bleed responsibly,"
            </span>{" "}
            we say{" "}
            <span className="text-accent font-bold">
              bleed ALL OVER THE PLACE
            </span>
          </p>

          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Build type-safe, full-stack apps with the newest, most experimental
            tools. Perfect for developers who can't stop trying new things.
          </p>

          <div className="mb-12">
            <InstallCommand />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90"
              onClick={() =>
                window.open(
                  "https://github.com/Tony-ArtZ/create-o3-app#readme",
                  "_blank"
                )
              }
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 bg-transparent"
              onClick={() =>
                window.open(
                  "https://github.com/Tony-ArtZ/create-o3-app",
                  "_blank"
                )
              }
            >
              <Star className="w-4 h-4" />
              Star on GitHub
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              Next.js 15
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              oRPC
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              Drizzle ORM
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              BetterAuth
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              ArkType
            </div>
          </div>
        </div>
      </section>

      {/* Terminal Screenshot Section */}
      <section className="relative z-10 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 via-accent/15 to-primary/10 rounded-2xl blur-2xl opacity-60 group-hover:opacity-80 transition-all duration-1000 group-hover:duration-200 animate-pulse"></div>

            <div className="relative rounded-xl overflow-hidden border border-border/30 bg-card/20 backdrop-blur-md transform perspective-1000 hover:rotate-x-1 hover:rotate-y-0.5 transition-all duration-500 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-background/10 via-transparent to-background/20 z-10 pointer-events-none"></div>

              <img
                src="https://res.cloudinary.com/tonyartz/image/upload/v1756016760/title_brenmc.png"
                alt="Terminal screenshot showing create-o3-app in action"
                className="w-full h-auto opacity-85 hover:opacity-95 transition-opacity duration-300 filter drop-shadow-2xl mix-blend-luminosity hover:mix-blend-normal"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose O3?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We love new shit. That dopamine hit from trying cutting-edge tech?
              We're addicted.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Bleeding Edge</CardTitle>
                <CardDescription>
                  We don't wait for "stable" or "production-ready" – we dive
                  headfirst into the newest tools.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Type Safety</CardTitle>
                <CardDescription>
                  From your database to your UI, every piece talks with perfect
                  TypeScript inference. No any types.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <Layers className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Modular Design</CardTitle>
                <CardDescription>
                  Don't want auth? Skip it. Don't need a database? No problem.
                  Every piece is optional.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Separator between Why Choose O3 and The O3 Stack */}
      <div className="relative z-10">
        <div className="container mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
        </div>
      </div>

      <section id="stack" className="relative z-10 py-20 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The O3 Stack
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technologies that make your development experience
              smooth and type-safe
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-card rounded-lg flex items-center justify-center border border-border/50">
                <img src="/orpc-logo.webp" alt="oRPC" className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">oRPC</h3>
              <p className="text-sm text-muted-foreground">
                The next-generation RPC framework with perfect TypeScript
                inference and minimal boilerplate
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-card rounded-lg flex items-center justify-center border border-border/50">
                <img
                  src="/arktype-logo.png"
                  alt="ArkType"
                  className="w-8 h-8"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">ArkType</h3>
              <p className="text-sm text-muted-foreground">
                Runtime validation that's 10x faster than Zod with
                TypeScript-first design
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-card rounded-lg flex items-center justify-center border border-border/50">
                <img
                  src="/drizzle-logo.png"
                  alt="Drizzle"
                  className="w-8 h-8"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">Drizzle ORM</h3>
              <p className="text-sm text-muted-foreground">
                Lightweight, performant ORM with excellent TypeScript support
                and SQL-like syntax
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-card rounded-lg flex items-center justify-center border border-border/50">
                <img src="/neon-logo.svg" alt="Neon" className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Neon</h3>
              <p className="text-sm text-muted-foreground">
                Serverless Postgres with branching, autoscaling, and
                point-in-time recovery
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-card rounded-lg flex items-center justify-center border border-border/50">
                <img
                  src="/betterauth-logo.png"
                  alt="BetterAuth"
                  className="w-8 h-8"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">BetterAuth</h3>
              <p className="text-sm text-muted-foreground">
                Modern authentication library with built-in security best
                practices and flexible configuration
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-card rounded-lg flex items-center justify-center border border-border/50">
                <img
                  src="/nextjs-logo.jpeg"
                  alt="Next.js"
                  className="w-8 h-8"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">Next.js 15</h3>
              <p className="text-sm text-muted-foreground">
                The latest React framework with App Router, Server Components,
                and cutting-edge features
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Separator between The O3 Stack and T3 vs O3 */}
      <div className="relative z-10">
        <div className="container mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
        </div>
      </div>

      {/* Comparison Section */}
      <section id="comparison" className="relative z-10 py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">T3 vs O3</h2>
            <p className="text-xl text-muted-foreground">
              Same philosophy, different execution
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-left py-4 px-4 font-semibold text-muted-foreground">
                    T3 Stack 🧘
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-primary">
                    O3 Stack 🫧
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-4 px-4 font-medium">Philosophy</td>
                  <td className="py-4 px-4 text-muted-foreground">
                    Bleed responsibly
                  </td>
                  <td className="py-4 px-4 text-primary">Bleed everywhere</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-4 px-4 font-medium">API Layer</td>
                  <td className="py-4 px-4 text-muted-foreground">tRPC</td>
                  <td className="py-4 px-4 text-primary">oRPC</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-4 px-4 font-medium">ORM</td>
                  <td className="py-4 px-4 text-muted-foreground">Prisma</td>
                  <td className="py-4 px-4 text-primary">Drizzle ORM</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-4 px-4 font-medium">Validation</td>
                  <td className="py-4 px-4 text-muted-foreground">Zod</td>
                  <td className="py-4 px-4 text-primary">ArkType</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium">Runtime vibe</td>
                  <td className="py-4 px-4 text-muted-foreground">
                    Safe & mindful
                  </td>
                  <td className="py-4 px-4 text-primary">
                    YOLO, dopamine-first
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to bleed?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join developers who can't stop trying new things
          </p>

          <InstallCommand />

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 mb-8">
            <Button
              variant="outline"
              className="gap-2 bg-transparent"
              onClick={() =>
                window.open(
                  "https://github.com/Tony-ArtZ/create-o3-app",
                  "_blank"
                )
              }
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </Button>
            <Button
              variant="outline"
              className="gap-2 bg-transparent"
              onClick={() =>
                window.open(
                  "https://www.npmjs.com/package/create-o3-app",
                  "_blank"
                )
              }
            >
              <ExternalLink className="w-4 h-4" />
              View on npm
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            Made with 🩸 and ❤️ by developers who embrace the bleeding edge
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <a href="/">
                <img
                  src="/o3-logo.png"
                  alt="O3 Logo"
                  className="w-6 h-6 object-contain bg-primary"
                />
              </a>
              <span className=" text-sm font-semibold tracking-tight">
                create-o3-app
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                onClick={() =>
                  window.open(
                    "https://github.com/Tony-ArtZ/create-o3-app",
                    "_blank"
                  )
                }
              >
                <Github className="w-4 h-4" />
                GitHub
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                onClick={() => window.open("https://x.com/AdarshUp4", "_blank")}
              >
                <Twitter className="w-4 h-4" />
                Twitter
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function InstallCommand() {
  const [copied, setCopied] = useState(false);
  const [packageManager, setPackageManager] = useState<
    "npx" | "bunx" | "yarn" | "pnpm"
  >("npx");

  const commands = {
    npx: "npx create-o3-app@latest",
    bunx: "bunx create-o3-app@latest",
    yarn: "yarn create o3-app",
    pnpm: "pnpm create o3-app@latest",
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(commands[packageManager]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center gap-4 max-w-fit mx-auto">
      {/* Package manager selector */}
      <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
        {(Object.keys(commands) as Array<keyof typeof commands>).map((pm) => (
          <button
            key={pm}
            onClick={() => setPackageManager(pm)}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              packageManager === pm
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {pm}
          </button>
        ))}
      </div>

      {/* Command display */}
      <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-4 font-mono text-sm">
        <Terminal className="w-4 h-4 text-primary" />
        <span className="text-muted-foreground">$</span>
        <span>{commands[packageManager]}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={copyToClipboard}
          className="h-6 w-6 p-0 ml-2"
        >
          {copied ? (
            <Check className="w-3 h-3 text-primary" />
          ) : (
            <Copy className="w-3 h-3" />
          )}
        </Button>
      </div>
    </div>
  );
}
