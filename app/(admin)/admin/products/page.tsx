// app/(admin)/admin/products/page.tsx
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ProductActions from "@/components/admin/ProductActions";

// Format cents → currency string
function formatPrice(cents: number): string {
  return `₦${(cents / 100).toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const LOW_STOCK_THRESHOLD = 20;
const WARN_STOCK_THRESHOLD = 50;

export default async function AdminProductsPage() {
  await requireRole("ADMIN");

  const products = await db.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  const lowStockCount = products.filter(
    (p) => p.totalYardsInStock < LOW_STOCK_THRESHOLD,
  ).length;

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1
            className="text-3xl font-bold text-slate-800 tracking-tight"
            style={{
              fontFamily: "var(--font-playfair, serif)",
              letterSpacing: "-0.02em",
            }}
          >
            Products
          </h1>
          <p className="text-slate-500 text-sm">
            {products.length} product{products.length !== 1 ? "s" : ""} total
            {lowStockCount > 0 && (
              <span className="ml-2 text-amber-600 font-medium">
                · {lowStockCount} low stock
              </span>
            )}
          </p>
        </div>

        <Link href="/admin/products/new">
          <Button
            className="
              flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm
              bg-[#D4A853] text-slate-900
              shadow-[0_2px_8px_rgba(212,168,83,0.3)]
              hover:brightness-105 hover:-translate-y-0.5
              active:translate-y-0 active:brightness-95
              transition-[transform,filter] duration-150
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]
            "
          >
            <Plus size={16} />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Stock legend */}
      <div className="flex items-center gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-red-100 border border-red-300" />
          Critical ({"<"}20 yards)
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-amber-50 border border-amber-200" />
          Low ({"<"}50 yards)
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-slate-200/80 overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.03)]">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 hover:bg-slate-50/80">
              <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider pl-5">
                Product
              </TableHead>
              <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider">
                Category
              </TableHead>
              <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider text-right">
                Stock (yds)
              </TableHead>
              <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider text-right">
                Retail / yd
              </TableHead>
              <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider text-right">
                Wholesale / yd
              </TableHead>
              <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider text-right pr-5">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-16 text-slate-400"
                >
                  <div className="space-y-2">
                    <p className="text-2xl">🧵</p>
                    <p className="text-sm font-medium">No products yet</p>
                    <p className="text-xs">
                      Add your first product to get started
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => {
                const isCritical =
                  product.totalYardsInStock < LOW_STOCK_THRESHOLD;
                const isLow =
                  !isCritical &&
                  product.totalYardsInStock < WARN_STOCK_THRESHOLD;

                return (
                  <TableRow
                    key={product.id}
                    className={`
                      border-b border-slate-100 last:border-0
                      transition-[background] duration-150
                      ${isCritical ? "bg-red-50/60 hover:bg-red-50" : ""}
                      ${isLow ? "bg-amber-50/40 hover:bg-amber-50/60" : ""}
                      ${!isCritical && !isLow ? "hover:bg-slate-50/60" : ""}
                    `}
                  >
                    {/* Product name */}
                    <TableCell className="pl-5 py-4">
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-slate-800">
                          {product.name}
                        </p>
                        {product.description && (
                          <p className="text-xs text-slate-400 line-clamp-1 max-w-[200px]">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </TableCell>

                    {/* Category */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="text-xs border-slate-200 text-slate-600 bg-white font-normal"
                      >
                        {product.category}
                      </Badge>
                    </TableCell>

                    {/* Stock */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {isCritical && (
                          <Badge className="text-[10px] px-1.5 py-0 h-4 bg-red-100 text-red-700 border border-red-200 font-medium">
                            Critical
                          </Badge>
                        )}
                        {isLow && (
                          <Badge className="text-[10px] px-1.5 py-0 h-4 bg-amber-100 text-amber-700 border border-amber-200 font-medium">
                            Low
                          </Badge>
                        )}
                        <span
                          className={`text-sm font-semibold tabular-nums ${
                            isCritical
                              ? "text-red-600"
                              : isLow
                                ? "text-amber-600"
                                : "text-slate-700"
                          }`}
                        >
                          {product.totalYardsInStock.toLocaleString()}
                        </span>
                      </div>
                    </TableCell>

                    {/* Retail price */}
                    <TableCell className="text-right">
                      <span className="text-sm text-slate-700 tabular-nums font-medium">
                        {formatPrice(product.retailPricePerYard)}
                      </span>
                    </TableCell>

                    {/* Wholesale price */}
                    <TableCell className="text-right">
                      <span className="text-sm text-emerald-700 tabular-nums font-medium">
                        {formatPrice(product.wholesalePricePerYard)}
                      </span>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right pr-5">
                      <ProductActions productId={product.id} />
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
