

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden hello">
      <div className="w-full flex-none md:w-64">
        
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12">
        {/* The children prop renders the specific dashboard page content */}
        {children}
      </div>
    </div>
  );
}
