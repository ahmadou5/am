// app/(admin)/admin/page.tsx
import { requireRole } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  MessageSquare,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Products",
    value: "48",
    sub: "+4 added this month",
    icon: Package,
    trend: "up",
    accent: "#D4A853",
    bg: "from-amber-500/10 to-amber-600/5",
    border: "border-amber-500/20",
  },
  {
    title: "Open Inquiries",
    value: "12",
    sub: "3 awaiting reply",
    icon: MessageSquare,
    trend: "up",
    accent: "#60A5FA",
    bg: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20",
    badge: {
      label: "3 urgent",
      color: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    },
  },
  {
    title: "Low Stock Items",
    value: "7",
    sub: "Below 50 yards threshold",
    icon: AlertTriangle,
    trend: "warn",
    accent: "#F87171",
    bg: "from-red-500/10 to-red-600/5",
    border: "border-red-500/20",
    badge: {
      label: "Needs attention",
      color: "bg-red-500/15 text-red-400 border-red-500/20",
    },
  },
];

const recentActivity = [
  {
    action: "New inquiry",
    detail: "Aso-oke bulk order — 200 yards",
    time: "2m ago",
    type: "inquiry",
  },
  {
    action: "Product updated",
    detail: "Ankara Print stock restocked",
    time: "1h ago",
    type: "product",
  },
  {
    action: "Low stock alert",
    detail: "Kente Weave — only 20 yards left",
    time: "3h ago",
    type: "alert",
  },
  {
    action: "New wholesaler",
    detail: "Lagos Fabrics Ltd registered",
    time: "5h ago",
    type: "user",
  },
];

export default async function AdminDashboardPage() {
  await requireRole("ADMIN");

  return (
    <div className="flex-1 p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1
          className="text-3xl font-bold text-slate-800 tracking-tight"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          Dashboard
        </h1>
        <p className="text-slate-500 text-sm">
          Welcome back. Here&apos;s what&apos;s happening with your store.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card
            key={stat.title}
            className={`
              relative overflow-hidden border bg-gradient-to-br ${stat.bg} ${stat.border}
              shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)]
              hover:shadow-[0_4px_12px_rgba(0,0,0,0.1),0_16px_32px_rgba(0,0,0,0.06)]
              hover:-translate-y-0.5
              transition-[transform,box-shadow] duration-300
            `}
          >
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium text-slate-500">
                  {stat.title}
                </CardTitle>
                {stat.badge && (
                  <Badge
                    variant="outline"
                    className={`text-[10px] px-2 py-0 h-4 font-medium border ${stat.badge.color}`}
                  >
                    {stat.badge.label}
                  </Badge>
                )}
              </div>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${stat.accent}18` }}
              >
                <stat.icon size={20} style={{ color: stat.accent }} />
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex items-end gap-2">
                <span
                  className="text-4xl font-bold tracking-tight text-slate-800"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  {stat.value}
                </span>
                {stat.trend === "up" && (
                  <TrendingUp size={16} className="text-emerald-500 mb-1.5" />
                )}
                {stat.trend === "warn" && (
                  <ArrowUpRight size={16} className="text-red-400 mb-1.5" />
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
            </CardContent>

            {/* Decorative corner accent */}
            <div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-10"
              style={{ backgroundColor: stat.accent }}
            />
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card className="border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
          <CardHeader className="pb-3 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <CardTitle
                className="text-base font-semibold text-slate-700"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Recent Activity
              </CardTitle>
              <Badge
                variant="outline"
                className="text-xs text-slate-400 border-slate-200"
              >
                Today
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-3 divide-y divide-slate-50">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-3 group">
                <div
                  className={`
                    w-2 h-2 rounded-full mt-1.5 flex-shrink-0
                    ${item.type === "alert" ? "bg-red-400" : ""}
                    ${item.type === "inquiry" ? "bg-blue-400" : ""}
                    ${item.type === "product" ? "bg-amber-400" : ""}
                    ${item.type === "user" ? "bg-emerald-400" : ""}
                  `}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-600">
                    {item.action}
                  </p>
                  <p className="text-xs text-slate-400 truncate mt-0.5">
                    {item.detail}
                  </p>
                </div>
                <span className="text-[11px] text-slate-400 flex-shrink-0">
                  {item.time}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle
              className="text-base font-semibold text-slate-700"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-2 gap-3">
            {[
              {
                label: "Add Product",
                icon: Package,
                href: "/admin/products/new",
                color: "#D4A853",
              },
              {
                label: "View Inquiries",
                icon: MessageSquare,
                href: "/admin/inquiries",
                color: "#60A5FA",
              },
              {
                label: "Stock Alerts",
                icon: AlertTriangle,
                href: "/admin/low-stock",
                color: "#F87171",
              },
              {
                label: "All Products",
                icon: Package,
                href: "/admin/products",
                color: "#34D399",
              },
            ].map((action) => (
              <a
                key={action.label}
                href={action.href}
                className="
                  flex flex-col items-center gap-2 p-4 rounded-xl
                  border border-slate-100 bg-slate-50/50
                  hover:border-slate-200 hover:bg-white hover:-translate-y-0.5
                  hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]
                  transition-[transform,box-shadow,background,border] duration-200
                  group
                "
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${action.color}18` }}
                >
                  <action.icon
                    size={18}
                    style={{ color: action.color }}
                    className="group-hover:scale-110 transition-transform duration-200"
                  />
                </div>
                <span className="text-xs font-medium text-slate-600 text-center">
                  {action.label}
                </span>
              </a>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
