import { NavLink } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
export default function CompanyMenu() {
  return <nav aria-label="A empresa" className="border-b border-border"><div className="container mx-auto flex flex-wrap gap-2 px-4 py-4">{[{ label: "Sobre nós", path: "/a-empresa" }, { label: "Nossa história", path: "/a-empresa/nossa-historia" }].map(item => <NavLink key={item.path} end to={item.path} className={({ isActive }) => cn(buttonVariants({ variant: "ghost" }), isActive ? "bg-muted text-primary" : "text-muted-foreground")}>{item.label}</NavLink>)}</div></nav>;
}
