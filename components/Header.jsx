"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, HeartPulse, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Mock user state
const currentUser = {
  name: "Kaushal",
  role: "PATIENT", // change to "DOCTOR", "ADMIN", or null for testing
  credits: 12
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const mobileMenuRef = useRef(null);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Doctors', href: '/doctors' },
    { name: 'Pricing', href: '/pricing' },
  ];

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileMenuOpen]);

  const getRoleAction = () => {
    if (!currentUser) {
      return { label: "Complete Profile", href: "/onboarding" };
    }
    switch (currentUser.role) {
      case "PATIENT": return { label: "My Appointments", href: "/appointments" };
      case "DOCTOR": return { label: "Dashboard", href: "/doctor" };
      case "ADMIN": return { label: "Admin", href: "/admin" };
      default: return { label: "Complete Profile", href: "/onboarding" };
    }
  };

  const action = getRoleAction();
  const showCredits = currentUser && (currentUser.role === "PATIENT" || currentUser.role === "DOCTOR");
  const initial = currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : '';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b shadow-sm h-16 transition-all duration-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        
        {/* Left: Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2 group hover:opacity-90 transition-opacity"
          aria-label="MediBook Home"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
            <HeartPulse className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground sm:block">MediBook</span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium transition-colors hover:text-emerald-600 ${isActive ? 'text-emerald-600' : 'text-muted-foreground'}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Desktop Actions & Profile */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Action Button */}
          <Link href={action.href}>
            <Button variant={currentUser?.role === 'ADMIN' ? 'destructive' : 'default'} size="sm" className={currentUser?.role !== 'ADMIN' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}>
              {action.label}
            </Button>
          </Link>

          {/* Credits Badge */}
          {showCredits && (
            <Badge variant="outline" className="gap-1.5 bg-emerald-50 text-emerald-700 border-emerald-200 font-medium whitespace-nowrap">
              <CreditCard className="w-4 h-4" />
              <span className="hidden lg:inline">{currentUser.credits} Credits</span>
              <span className="lg:hidden">{currentUser.credits}</span>
            </Badge>
          )}

          {/* Avatar / Login */}
          {currentUser ? (
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shadow-sm border border-emerald-200 cursor-pointer hover:bg-emerald-200 transition-colors">
              {initial}
            </div>
          ) : (
            <Link href="/onboarding">
              <Button variant="outline" size="sm" className="font-semibold rounded-full px-6">
                Log In
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Profile Preview (optional, if we want them logged in quickly visible) */}
          {currentUser && (
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm border border-emerald-200">
              {initial}
            </div>
          )}
          
          <button 
            className="p-2 -mr-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-background/80 backdrop-blur-sm md:hidden animate-in fade-in duration-200">
          <div 
            ref={mobileMenuRef}
            id="mobile-menu"
            className="absolute top-0 left-0 right-0 bg-background border-b shadow-lg flex flex-col p-4 animate-in slide-in-from-top-4 duration-200"
          >
            <nav className="flex flex-col space-y-2 mb-6" aria-label="Mobile Navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center h-11 px-4 rounded-md text-base font-medium transition-colors ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
            
            <div className="flex flex-col gap-4 border-t pt-6 pb-2 px-2">
              <div className="flex items-center justify-between">
                {currentUser ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold border border-emerald-200">
                      {initial}
                    </div>
                    <div>
                      <p className="font-semibold text-sm leading-none">{currentUser.name}</p>
                      <p className="text-xs text-muted-foreground capitalize mt-1">{currentUser.role.toLowerCase()}</p>
                    </div>
                  </div>
                ) : (
                  <Link href="/onboarding" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full h-11 font-semibold rounded-xl">
                      Log In
                    </Button>
                  </Link>
                )}

                {showCredits && (
                  <Badge variant="outline" className="gap-1.5 bg-emerald-50 text-emerald-700 border-emerald-200 font-medium">
                    <CreditCard className="w-4 h-4" />
                    <span>{currentUser.credits} Credits</span>
                  </Badge>
                )}
              </div>

              {currentUser && (
                <Link href={action.href} onClick={() => setMobileMenuOpen(false)} className="w-full">
                  <Button variant={currentUser?.role === 'ADMIN' ? 'destructive' : 'default'} className={`w-full h-11 font-semibold rounded-xl ${currentUser?.role !== 'ADMIN' ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}`}>
                    {action.label}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
