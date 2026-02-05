import irisLogo from "@/assets/images/iris_logo_blue.png";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTrigger
} from "@/components/ui/drawer";
import { PROTECTED_PATHS } from "@/config/path";
import { cn } from "@/lib/utils";
import { Home, Menu, MessageSquare, Settings } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface SidebarItem {
  id: string;
  name: string;
  path: string;
  icon: React.ReactNode;
}

const sidebarItems: SidebarItem[] = [
  {
    id: "ai-tools",
    name: "AI Tools",
    path: PROTECTED_PATHS.DASHBOARD,
    icon: <Home className="h-5 w-5" />,
  },
  {
    id: "chat",
    name: "Chat",
    path: "/chat",
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    id: "settings",
    name: "Settings",
    path: "/settings",
    icon: <Settings className="h-5 w-5" />,
  },
];

interface SidebarProps {
  isMobile?: boolean;
}

const SidebarContent = ({
  isMobile = false,
  onLinkClick,
}: {
  isMobile?: boolean;
  onLinkClick?: () => void;
}) => {
  const location = useLocation();

  return (
    <nav className={cn("flex flex-col gap-2", isMobile && "p-4")}>
      {sidebarItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.id}
            to={item.path}
            onClick={onLinkClick}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:no-underline!",
              isActive
                ? "bg-primary/5"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export const Sidebar = ({ isMobile = false }: SidebarProps) => {
  const [open, setOpen] = useState(false);

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen} direction="left">
        <DrawerTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <div className="flex items-center justify-center mb-4 border-b border-border pb-4">
              <img src={irisLogo} alt="Iris Logo" className="size-24" />
            </div>
          </DrawerHeader>
          <SidebarContent
            isMobile={true}
            onLinkClick={() => setOpen(false)}
          />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:border-r lg:bg-card">
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center justify-center mb-4 border-b border-border pb-4">
          <img src={irisLogo} alt="Iris Logo" className="size-24" />
        </div>
        <SidebarContent />
      </div>
    </aside>
  );
};
