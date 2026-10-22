import "./globals.css";
import Providers from "../components/Providers";

export const metadata = {
  title: "Resume Builder - Create your Resume in Minutes",
  description: "Create, edit and download professional resumes with AI-powered assistance.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
