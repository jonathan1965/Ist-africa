"use client";

import * as React from "react";

import { NavMain } from "@/components/ui/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  BadgeCheck,
  BriefcaseBusiness,
  ChevronsUpDown,
  CircleUser,
  LayoutGrid,
  LogOut,
  Search,
  Settings,
  Sliders,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
} from "@/components/ui/sidebar";
import { useLocation, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import LogoutModal from "../modal/LogoutModal";
import useModalState from "@/hooks/useModalState";
import { useAuth } from "@/context/auth.context";

const get2LetterInitials = (name: string) => {
  const [firstName, lastName] = name.split(" ");
  return `${firstName.charAt(0)}${lastName.charAt(0)}`;
};

export function AdminSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const pathname = useLocation().pathname;

  const { open } = useSidebar();

  const adminLinks = [
    {
      title: "Dashboard & Overview",
      url: "/admin/dashboard",
      icon: LayoutGrid,
      isActive: pathname.startsWith("/admin/dashboard"),
    },
    {
      title: "Organizations",
      url: "/admin/organizations",
      icon: BriefcaseBusiness,
      isActive: pathname.startsWith("/admin/organizations"),
    },
    // users
    {
      title: "System Admins",
      url: "/admin/admins",
      icon: CircleUser,
      isActive: pathname.startsWith("/admin/admins"),
    },
    // settings
    {
      title: "General Settings",
      url: "/admin/settings",
      icon: Settings,
      isActive: pathname.startsWith("/admin/settings"),
    },
  ];

  const logoutModal = useModalState();

  const { user } = useAuth();

  const { isMobile } = useSidebar();

  const [search, setSearch] = React.useState("");

  const navigate = useNavigate();

  return (
    <>
      {" "}
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-white">
                  <Sliders className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">Table Tronic</span>
                  <span className="text-xs text-muted-foreground">
                    Admin Panel
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          {open && <SearchForm search={search} setSearch={setSearch} />}
        </SidebarHeader>
        <SidebarContent>
          <NavMain title="System Administration" items={adminLinks} />
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  >
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage src={user?.profileUrl} alt={user?.name} />
                      <AvatarFallback className="rounded-lg  text-primary   !border uppercase">
                        {user?.name && get2LetterInitials(user?.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate text-sm font-semibold">
                        {user?.name}
                      </span>
                      <span className="truncate text-xs">Admin</span>
                    </div>
                    <ChevronsUpDown className="ml-auto size-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                  side={isMobile ? "bottom" : "right"}
                  align="end"
                  sideOffset={4}
                >
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                      <Avatar className="h-8 w-8 rounded-lg">
                        <AvatarImage src={user?.profileUrl} alt={user?.name} />
                        <AvatarFallback className="rounded-lg text-primary border-orange-600 !border uppercase">
                          {user?.name && get2LetterInitials(user?.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-semibold text-black">
                          {user?.name}
                        </span>
                        <span className="truncate text-xs">
                          {user?.role || "Admin"}
                        </span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <BadgeCheck size={16} />
                      Account settings
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => logoutModal.open()}>
                    <LogOut size={16} />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <LogoutModal open={logoutModal.isOpen} onClose={logoutModal.close} />
    </>
  );
}

export function SearchForm({ ...props }) {
  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="relative">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <SidebarInput
            id="search"
            placeholder="Search here..."
            className="pl-8"
            value={props.search}
            onChange={(e) => props.setSearch(e.target.value)}
          />
          <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 select-none opacity-50" />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  );
}
