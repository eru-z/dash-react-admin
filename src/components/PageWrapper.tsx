interface Props {
  children: React.ReactNode;
}

export function PageWrapper({ children }: Props) {
  return (
    <div className="p-8 min-h-screen">
      {children}
    </div>
  );
}
