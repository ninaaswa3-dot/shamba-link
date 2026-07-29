import React from "react";
import { CreditCard, FileText, LogOut, Settings, User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface Profile {
  name: string;
  email: string;
  avatar: string;
  subscription?: string;
  model?: string;
}

interface MenuItem {
  label: string;
  value?: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}

const SAMPLE_PROFILE_DATA: Profile = {
  name: "Eugene An",
  email: "eugene@kokonutui.com",
  avatar:
    "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/profile-mjss82WnWBRO86MHHGxvJ2TVZuyrDv.jpeg",
  subscription: "PRO",
  model: "Gemini 2.0 Flash",
};

interface ProfileDropdownProps extends React.HTMLAttributes<HTMLDivElement> {
  data?: Profile;
  showTopbar?: boolean;
}

export default function ProfileDropdown({
  data = SAMPLE_PROFILE_DATA,
  className,
  ...props
}: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const menuItems: MenuItem[] = [
    {
      label: "Profile",
      href: "#",
      icon: <User className="h-4 w-4" />,
    },
    {
      label: "Model",
      value: data.model,
      href: "#",
      icon: <Bot className="h-4 w-4" />,
    },
    {
      label: "Subscription",
      value: data.subscription,
      href: "#",
      icon: <CreditCard className="h-4 w-4" />,
    },
    {
      label: "Settings",
      href: "#",
      icon: <Settings className="h-4 w-4" />,
    },
    {
      label: "Terms & Policies",
      href: "#",
      icon: <FileText className="h-4 w-4" />,
      external: true,
    },
  ];

  return (
    <div className={cn("relative", className)} {...props}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-4 rounded-2xl border border-zinc-200/60 bg-white p-3 transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50/80 hover:shadow-sm focus:outline-none dark:border-zinc-800/60 dark:bg-zinc-900"
        type="button"
      >
        <div className="flex-1 text-left">
          <div className="font-medium text-sm text-zinc-900 leading-tight dark:text-zinc-100">
            {data.name}
          </div>
          <div className="text-xs text-zinc-500 leading-tight dark:text-zinc-400">
            {data.email}
          </div>
        </div>
        <div className="h-9 w-9 overflow-hidden rounded-full bg-slate-200">
          <img
            alt={data.name}
            className="h-full w-full object-cover"
            src={data.avatar}
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-800 dark:bg-zinc-900 z-50">
          <div className="space-y-1">
            {menuItems.map((item, idx) => (
              <a
                key={idx}
                className="flex cursor-pointer items-center justify-between rounded-xl p-2.5 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                href={item.href}
              >
                <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.value && (
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                    {item.value}
                  </span>
                )}
              </a>
            ))}
          </div>
          <div className="mt-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <button
              className="flex w-full items-center gap-2 rounded-xl p-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50"
              type="button"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
