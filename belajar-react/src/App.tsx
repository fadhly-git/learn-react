import "./App.css";
import { AppSidebar } from "./components/navbar1";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { Separator } from "./components/ui/separator";
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AppRoutes } from "./Routes";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="learn-react-theme">
      <div className="w-full flex justify-center items-center">
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sticky top-0 z-10 bg-background/80 backdrop-blur border-b px-4">
              <div className="flex items-center gap-2 px-4">
                <SidebarTrigger className="-ml-1" />
                <Separator
                  orientation="vertical"
                  className="mr-2 data-[orientation=vertical]:h-4"
                />
              </div>
            </header>
            <div className="w-full flex items-center justify-center flex-col">
              <ScrollArea className="h-[calc(100vh-4rem)] w-full">
                <AppRoutes />
              </ScrollArea>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>

    </ThemeProvider>
  );
}


export default App;
