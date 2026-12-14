import { Mail, MessageCircle, Phone } from "lucide-react";

const actions = [
  {
    label: "Chat on WhatsApp",
    href: "https://wa.me/2349076761102",
    icon: MessageCircle,
    className: "bg-[#25D366] hover:bg-[#1fb95a]",
    external: true,
  },
  {
    label: "Contact me",
    href: "/contact",
    icon: Phone,
    className: "bg-cyan-600 hover:bg-cyan-500",
  },
  {
    label: "Email me on Gmail",
    href: "mailto:enochmicah3@gmail.com",
    icon: Mail,
    className: "bg-red-600 hover:bg-red-500",
  },
];

export default function FloatingContact() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-3"
    >
      {actions.map(({ label, href, icon: Icon, className, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
        >
          <Icon size={22} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}