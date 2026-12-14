import type { ReactNode } from "react";
import "./Layout.css";

// Layout ne connaît ni Header, ni Feed, ni la barre latérale :
// il reçoit simplement ce qu'il doit placer dans chaque zone.
interface LayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout">
      <div className="layout__header">{header}</div>
      <main className="layout__main">{children}</main>
      <aside className="layout__sidebar">{sidebar}</aside>
    </div>
  );
}
