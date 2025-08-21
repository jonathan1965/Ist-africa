"use client";

import { ChevronRight, ExternalLink, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Fragment } from "react/jsx-runtime";

export function NavMain({
  items,
  title,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    isExternal?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
  title: string;
}) {
  const pathname = useLocation().pathname;

  return (
    <SidebarGroup className="pt-0">
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item, index) => (
          <Fragment key={index}>
            {!item.items ? (
              <>
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    className={cn({
                      "bg-primary/20 text-primary": pathname === item.url,
                    })}
                    asChild
                  >
                    <Link
                      onClick={() => {
                        if (item.isExternal) {
                          window.open(item.url, "_blank");
                        }
                      }}
                      to={item.isExternal ? "#" : item.url}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                      {item?.isExternal && (
                        <ExternalLink className="ml-auto h-3 w-3" />
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            ) : (
              <Collapsible
                key={item.title}
                asChild
                className="group/collapsible"
                defaultOpen={item["isActive"]}
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem, i) => (
                        <SidebarMenuSubItem key={i}>
                          <SidebarMenuSubButton
                            className={cn({
                              "bg-primary/20 text-primary": pathname.startsWith(
                                subItem.url
                              ),
                            })}
                            asChild
                          >
                            <Link to={subItem.url}>
                              <span>{subItem.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            )}
          </Fragment>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
