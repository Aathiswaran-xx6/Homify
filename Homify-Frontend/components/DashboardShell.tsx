"use client";

import { AuthUser, Role } from "@/lib/types";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { logout } from "@/lib/auth";

interface DashboardShellProps {
  role: Role;
  user: AuthUser;
  searchText: string;
  onSearchChange: (value: string) => void;
  children: React.ReactNode;
}

export default function DashboardShell({
  role,
  user,
  searchText,
  onSearchChange,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showAccount, setShowAccount] = useState(false);

  const items = useMemo(() => {
    if (role === "OWNER") {
      return [
        { label: "My Properties", href: "/owner/properties" },
        { label: "Add Property", href: "/owner/properties/add" },
        { label: "Update Property", href: "/owner/properties/update" },
        { label: "Book Requests", href: "/owner/requests" },
      ];
    }

    return [
      { label: "My Booking History", href: "/bookings/history" },
      { label: "Upcoming Bookings", href: "/bookings/upcoming" },
      { label: "Closed Bookings", href: "/bookings/closed" },
    ];
  }, [role]);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="dashboard-shell">
      <aside className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
        {sidebarOpen && (
          <>
            <p className="menu-title">MENU</p>
            <ul className="menu-list">
              {items.map((item) => (
                <li key={item.href} className="menu-item">
                  <Link className={pathname === item.href ? "active" : ""} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>

      <main className="content">
        <div className="topbar">
          <button className="menu-btn" onClick={() => setSidebarOpen((prev) => !prev)}>
            ☰ Menu
          </button>

          <Link
            href={role === "OWNER" ? "/owner/properties" : "/home"}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <h1 className="title">HOMIFY</h1>
          </Link>

          <div className="account">
            <button className="account-btn" onClick={() => setShowAccount((prev) => !prev)}>
              {user.name}
            </button>
            {showAccount && (
              <div className="account-pop">
                <p>
                  <strong>Name:</strong> {user.name}
                </p>
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
                <p>
                  <strong>Role:</strong> {user.role}
                </p>
                <button className="btn-secondary" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="search-wrap">
          <input
            type="text"
            placeholder="Search properties by title or location"
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        {children}
      </main>
    </div>
  );
}
