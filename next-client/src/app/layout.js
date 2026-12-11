import "./globals.css";
import Providers from "../components/Providers";

export const metadata = {
  title: "ResumeFit - AI-Powered Resume Builder",
  description: "Create, edit and download professional resumes with AI-powered assistance.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
