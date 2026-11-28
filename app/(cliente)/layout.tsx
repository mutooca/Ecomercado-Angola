import SidebarCliente from "./sidebar_c/page";
export default function LayoutCliente({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div>
      <SidebarCliente />
      <main className="flex-1 ml-64">{children}</main>;
    </div>
  );
}
