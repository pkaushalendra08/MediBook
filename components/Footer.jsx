"use client";

import Link from "next/link";
import { HeartPulse, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const links = [
    { name: "Home", href: "/" },
    { name: "Doctors", href: "/doctors" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/#" },
    { name: "Privacy", href: "/#" },
  ];

  return (
    <footer className="w-full bg-background border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          
          {/* Brand */}
          <div className="flex flex-col space-y-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 group hover:opacity-90 transition-opacity w-fit"
              aria-label="MediBook Home"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shadow-sm">
                <HeartPulse className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">MediBook</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Seamless healthcare management and doctor appointments from the comfort of your home.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:items-center space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-3" aria-label="Footer Navigation">
              {links.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-emerald-600 transition-colors w-fit"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-semibold text-foreground">Subscribe to Newsletter</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Get the latest health updates and platform news delivered to your inbox.
            </p>
            <form className="flex w-full max-w-sm items-center gap-2" onSubmit={(e) => e.preventDefault()}>
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full pl-9 pr-4 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
                  required
                />
              </div>
              <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MediBook. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <HeartPulse className="w-4 h-4 text-rose-500 fill-rose-500" /> for better healthcare.
          </p>
        </div>
      </div>
    </footer>
  );
}
