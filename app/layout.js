import './globals.css';

export const metadata = {
  title: 'User Directory',
  description: 'Beginner Next.js app that lists users and shows details.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          {children}
          <footer>Next.js Beginner • JSONPlaceholder data</footer>
        </div>
      </body>
    </html>
  );
}
