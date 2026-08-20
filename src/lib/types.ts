// Central type definitions for TechStoreOS.
// These model the shape the future backend/API is expected to return,
// so UI components can be wired to real data later without redesign.

export type ProductCategory =
  | "Smartphones"
  | "Laptops"
  | "Tablets"
  | "Accessories"
  | "Audio"
  | "Networking"
  | "Computer Parts"
  | "Smart Devices"
  | "Gaming"
  | "Other";

export type ProductCondition = "New" | "Used" | "Refurbished";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  brand: string;
  costPrice: number;
  sellingPrice: number;
  stockQty: number;
  minStock: number;
  condition: ProductCondition;
  /** Whether this product line requires per-unit IMEI/serial tracking (e.g. phones, laptops). */
  requiresSerial: boolean;
  /** Populated only when requiresSerial is true and a specific unit is referenced. */
  imeiOrSerial?: string;
  warrantyMonths: number;
  image?: string;
  supplierId?: string;
  updatedAt: string;
}

export type StockMovementType = "Stock In" | "Stock Out" | "Adjustment" | "Return";

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: StockMovementType;
  quantity: number;
  reason: string;
  staffName: string;
  date: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  location: string;
  totalSpent: number;
  totalOrders: number;
  lastPurchase: string;
  loyaltyTier: "Standard" | "Silver" | "Gold";
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email?: string;
  location: string;
  productsSupplied: number;
  totalOwed: number;
  status: "Active" | "Inactive";
}

export type PaymentMethod = "Cash" | "Mobile Money" | "Card" | "Bank Transfer" | "Credit";

export type TransactionStatus = "Completed" | "Pending" | "Refunded" | "Failed";

export interface TransactionItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Transaction {
  id: string;
  customerName: string;
  customerId?: string;
  items: TransactionItem[];
  productSummary: string;
  paymentMethod: PaymentMethod;
  amount: number;
  status: TransactionStatus;
  staffName: string;
  date: string;
}

export type ExpenseCategory =
  | "Rent"
  | "Utilities"
  | "Salaries"
  | "Logistics"
  | "Marketing"
  | "Repairs"
  | "Miscellaneous";

export interface Expense {
  id: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  paymentMethod: PaymentMethod;
  recordedBy: string;
  date: string;
  notes?: string;
}

export type StaffRole = "Owner" | "Manager" | "Sales Associate" | "Cashier" | "Technician";

export interface StaffMember {
  id: string;
  name: string;
  role: StaffRole;
  phone: string;
  email: string;
  status: "Active" | "On Leave" | "Inactive";
  joinedDate: string;
  salesThisMonth: number;
  avatarInitials: string;
}

export interface SalesDataPoint {
  date: string;
  label: string;
  sales: number;
  profit: number;
}

export interface KpiSummary {
  todaysSales: number;
  todaysSalesChange: number;
  todaysProfit: number;
  todaysProfitChange: number;
  transactionsCount: number;
  transactionsChange: number;
  lowStockCount: number;
}
