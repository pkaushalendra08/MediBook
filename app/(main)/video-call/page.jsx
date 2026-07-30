import { VideoCallUI } from "./video-call-ui";

export default function VideoCallPage({ searchParams }) {
  // Ignored sessionId and token for frontend-only version
  return (
    <div className="container mx-auto px-4 py-8">
      <VideoCallUI />
    </div>
  );
}
