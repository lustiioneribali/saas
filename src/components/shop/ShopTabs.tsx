import { useLocation, Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface Tab {
  label: string;
  path: string;
}

interface ShopTabsProps {
  tabs?: Tab[];
  categorySlug?: string;
}

export const ShopTabs = ({ tabs, categorySlug }: ShopTabsProps) => {
  const location = useLocation();
  
  const basePath = categorySlug ? `/categoria/${categorySlug}` : "";
  
  const defaultTabs: Tab[] = [
    { label: "Início", path: basePath || "/" },
    { label: "Produtos", path: "/produtos" },
    { label: "Categorias", path: "/categorias" },
  ];

  const finalTabs = tabs || defaultTabs;

  return (
    <nav className="flex border-b border-[#f1f1f2] bg-background">
      {finalTabs.map((tab) => {
        const isActive = location.pathname === tab.path || 
          (tab.path !== "/" && location.pathname.startsWith(tab.path));
        
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={cn(
              "flex-1 py-3 text-center text-[14px] font-medium border-b-2 transition-colors",
              isActive 
                ? "text-foreground border-foreground" 
                : "text-[#86868b] border-transparent"
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
};
