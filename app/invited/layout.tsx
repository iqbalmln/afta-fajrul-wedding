export default function InvitedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen relative overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}
