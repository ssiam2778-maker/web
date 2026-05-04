export const metadata = {
  title: 'PieterKoopt - Art Selling Service',
  description: 'Professional art selling service',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
