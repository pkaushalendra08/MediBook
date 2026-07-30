"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, User, Video, VideoOff, Mic, MicOff, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export function VideoCallUI() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);

  useEffect(() => {
    // Simulate connection delay
    const timer = setTimeout(() => {
      setIsLoading(false);
      setIsConnected(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleEndCall = () => {
    router.push("/appointments");
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
        <p className="text-muted-foreground text-lg">Loading video call components...</p>
      </div>
    );
  }

  const getStatusText = () => {
    return `Camera ${isVideoEnabled ? "on" : "off"} • Microphone ${isAudioEnabled ? "on" : "off"}`;
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Video Consultation</h1>
        <p className={`font-medium ${isConnected ? "text-emerald-600" : "text-amber-500"}`}>
          {isConnected ? "Connected" : "Connection Failed"}
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Left Panel: You */}
        <div className="rounded-2xl border-2 overflow-hidden shadow-sm flex flex-col">
          <div className="bg-emerald-600 px-4 py-2 text-white font-medium text-sm text-center">
            You
          </div>
          <div className="bg-muted h-[300px] md:h-[400px] flex items-center justify-center relative">
            {!isVideoEnabled ? (
              <div className="w-24 h-24 bg-muted-foreground/20 rounded-full flex items-center justify-center">
                <VideoOff className="w-10 h-10 text-muted-foreground" />
              </div>
            ) : (
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-emerald-600" />
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Other Participant */}
        <div className="rounded-2xl border-2 overflow-hidden shadow-sm flex flex-col">
          <div className="bg-emerald-600 px-4 py-2 text-white font-medium text-sm text-center">
            Other Participant
          </div>
          <div className="bg-muted h-[300px] md:h-[400px] flex items-center justify-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Video Controls */}
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center justify-center gap-6">
          {/* Toggle Video */}
          <Button 
            variant="outline" 
            size="icon" 
            className={`w-16 h-16 rounded-full border-2 ${!isVideoEnabled ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100 hover:text-red-700" : "hover:bg-muted"}`}
            onClick={() => setIsVideoEnabled(!isVideoEnabled)}
          >
            {isVideoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </Button>

          {/* End Call */}
          <Button 
            size="icon" 
            className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 shadow-lg"
            onClick={handleEndCall}
          >
            <PhoneOff className="w-6 h-6 text-white" />
          </Button>

          {/* Toggle Audio */}
          <Button 
            variant="outline" 
            size="icon" 
            className={`w-16 h-16 rounded-full border-2 ${!isAudioEnabled ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100 hover:text-red-700" : "hover:bg-muted"}`}
            onClick={() => setIsAudioEnabled(!isAudioEnabled)}
          >
            {isAudioEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </Button>
        </div>

        {/* Bottom Status */}
        <div className="text-center space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            {getStatusText()}
          </p>
          <p className="text-xs text-muted-foreground/80 max-w-sm mx-auto">
            When you're finished with your consultation, click the red button to end the call.
          </p>
        </div>
      </div>
    </div>
  );
}
