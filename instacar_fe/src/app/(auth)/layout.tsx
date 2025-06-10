export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full flex min-h-full flex-col bg-body-gradient text-white" style={{ backgroundAttachment: "fixed" }}>
      {children}
      <div id="modal-root" />
    </div>
  );
}