/**
 * AI Tools Dashboard Route
 * 
 * This is the main dashboard where users are redirected after login.
 * Protected route that requires authentication and VIEW_DASHBOARD permission.
 */
import { PERMISSIONS } from "@/auth/permissions";
import { Sidebar } from "./components/Sidebar";
import { ToolCard } from "./components/ToolCard";
import { GraduationCap } from "lucide-react";
import { Can } from "@/auth/PermissionGuard";
import { useAppSelector } from "@/store";

const tools = [
  {
    id: "grade-with-ai",
    name: "Grade with AI",
    description:
      "Grade student submissions with AI assistance.",
    icon: GraduationCap,
    permission: PERMISSIONS.VIEW_GRADE_WITH_AI,
  },
];

export const AiTools = () => {
  const { user } = useAppSelector((state) => state.auth);
  const handleToolClick = (toolId: string) => {
    // TODO: Navigate to tool page when implemented
    console.log(`Clicked tool: ${toolId}`);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile Sidebar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-14 items-center px-4">
          <Sidebar isMobile={true} />
          <h1 className="ml-4 text-lg font-semibold">AI Tools</h1>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-6 lg:mb-8 hidden lg:flex">
            <h3>AI Tools</h3>
            <p className="text-muted-foreground">
              Choose an AI tool to get started
            </p>
          </div>

          {/* Tools Grid */}
          <div className="pt-20 lg:pt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6">
            {tools.map((tool) => (
              <Can perform={tool.permission} role={user?.role}>
                <ToolCard
                  key={tool.id}
                  name={tool.name}
                  description={tool.description}
                  icon={tool.icon}
                  onClick={() => handleToolClick(tool.id)}
                />
              </Can>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
