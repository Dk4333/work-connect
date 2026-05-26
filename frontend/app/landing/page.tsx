'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AuthForm from '@/app/landing/components/auth-form';
import Image from 'next/image';

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState('signin');

  return (
    <div className="relative h-screen bg-white flex items-center justify-center p-4 overflow-hidden">
      {/* Background video - place a video at /public/landing-bg.mp4 or use an external URL. Add poster fallback if desired */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none z-0"
        src="/landing-bg.mp4"
        poster="/landing-bg.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      {/* Gradient overlay to keep foreground readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/30 z-10 pointer-events-none" />

      <div className="w-full max-w-md z-20 flex flex-col items-center justify-center gap-6 px-4">
        {/* Header Section */}
        <div className="text-center -mt-6">
          <div className="flex items-center justify-center mb-4">
            <Image
              src="/logo.png"
              alt="WorkConnect Logo"
              width={56}
              height={56}
              className="w-14 h-14 drop-shadow-lg rounded-full bg-white/10 p-1"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2 leading-tight drop-shadow-[0_6px_16px_rgba(0,0,0,0.6)]">
            <span className="text-primary">Tripfactory </span>
            <span className="text-foreground">WorkConnect</span>
          </h1>
          <p className="text-foreground text-sm sm:text-base drop-shadow-sm">
            Reward employees with travel credits
          </p>
        </div>

        {/* Auth Card (glassy) */}
        <div className="w-full bg-white/75 backdrop-blur-sm rounded-xl border border-white/20 shadow-xl p-6">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted">
              <TabsTrigger value="signin" className="text-sm font-medium">
                Sign In
              </TabsTrigger>
              <TabsTrigger value="signup" className="text-sm font-medium">
                Sign Up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-0">
              <AuthForm isSignUp={false} />
            </TabsContent>

            <TabsContent value="signup" className="mt-0">
              <AuthForm isSignUp={true} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
