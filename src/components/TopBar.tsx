import { Mail, Phone } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-topbar text-foreground py-2 px-4">
      <div className="container mx-auto flex justify-end items-center gap-6 text-sm">
        <a href="mailto:info@company.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Mail className="w-4 h-4" />
          <span>info@company.com</span>
        </a>
        <a href="tel:+1234567890" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Phone className="w-4 h-4" />
          <span>+1 (234) 567-890</span>
        </a>
      </div>
    </div>
  );
};

export default TopBar;
