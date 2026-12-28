export const MainLayout = ({ children }) => {
  return (
    <main className="mx-auto max-h-screen grid max-w-[1400px] grid-cols-1 gap-6 p-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
      {children}
    </main>
  );
};
