"use client";

import {
  BookOpenCheck,
  Code2,
  FileText,
  GitMerge,
  LayoutTemplate,
  Network,
  PlayCircle,
  Search,
  Settings,
  Sliders,
  TestTube2,
  Upload,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

// Daftar topik belajar React
const topics = [
  {
    title: "Komponen",
    url: "/komponen",
    icon: LayoutTemplate,
  },
  {
    title: "Props & State",
    url: "/props-state",
    icon: Sliders,
  },
  {
    title: "Event Handling",
    url: "/event-handling",
    icon: PlayCircle,
  },
  {
    title: "Conditional Rendering",
    url: "/conditional-rendering",
    icon: Code2,
  },
  {
    title: "Looping",
    url: "/looping",
    icon: BookOpenCheck,
  },
  {
    title: "Form Handling",
    url: "/form-handling",
    icon: FileText,
  },
  {
    title: "Hooks",
    url: "/hooks",
    icon: GitMerge,
  },
  {
    title: "Fetch API",
    url: "/fetch-api",
    icon: Network,
  },
  {
    title: "Routing",
    url: "/routing",
    icon: Search,
  },
  {
    title: "State Management",
    url: "/state-management",
    icon: Settings,
  },
  {
    title: "Testing",
    url: "/testing",
    icon: TestTube2,
  },
  {
    title: "Deploy",
    url: "/deploy",
    icon: Upload,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="min-h-screen border-r bg-background">
      <SidebarHeader>
        Belajar React ts
      </SidebarHeader>
      <NavMain />
      <SidebarSeparator className="my-2" />
    </Sidebar>
  );
}


function NavMain() {
  const path = window.location.pathname;
  
  // Fungsi untuk menandai menu yang aktif
  const isActive = (url: string) => {
    return path.includes(url);
  };
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>RoadMap Belajar React TS</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {topics.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild className={isActive(item.url) ? "bg-accent/50 border border-primary" : ""}>
                  <a href={item.url} className="flex items-center gap-2">
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  )
}