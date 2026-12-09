import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
export default function CompanyMenu() {
  return <nav aria-label="A empresa" className="border-b border-border"><div className="container mx-auto flex flex-wrap gap-2 px-4 py-4">{[{ label: "Sobre nós", path: "/a-empresa" }, { label: "Nossa história", path: "/a-empresa/nossa-historia" }].map(item => <Button key={item.path} variant="ghost" asChild><NavLink end to={item.path} className={({ isActive }) => isActive ? "bg-muted text-primary" : "text-muted-foreground"}>{item.label}</NavLink></Button>)}</div></nav>;
}
