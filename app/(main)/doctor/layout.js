export default function DoctorDashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-muted/20">
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        {children}
      </div>
    </div>
  );
}
