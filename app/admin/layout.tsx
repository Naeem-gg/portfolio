export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/60 bg-card/40">
        <div className="container-narrow section-pad py-3">
          <p className="mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Portfolio CMS
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}
