export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Account {
  id: string;
  name: string;
  slug: string;
  logo?: string;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  type: 'store' | 'brand' | 'project' | 'region' | 'environment';
  lastActivity: string;
  productsCount: number;
  membersCount: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  status: 'draft' | 'active' | 'archived';
  type: 'simple' | 'variable' | 'digital';
  category: string;
  variants: number;
  updatedAt: string;
  price?: number;
  compareAtPrice?: number;
  costPrice?: number;
  description?: string;
  shortDescription?: string;
  tags?: string[];
  media?: string[];
  weight?: number;
  isDigital?: boolean;
  digitalFileUrl?: string;
  downloadLimit?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  children?: Category[];
  productCount: number;
  parentId?: string;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
  position: number;
}

export interface AttributeGroup {
  id: string;
  name: string;
  attributes: Attribute[];
}

export interface Attribute {
  id: string;
  name: string;
  type: 'text' | 'number' | 'boolean' | 'select' | 'multi_select' | 'textarea' | 'url' | 'date';
  required: boolean;
  group: string;
  displayOrder: number;
  options?: string[];
}

export interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  joinedAt: string;
  avatar?: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  workspace: string;
}

export interface ApiKey {
  id: string;
  name: string;
  role: string;
  createdAt: string;
  lastUsed: string;
  expiry: string;
  prefix: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  type: string;
  size: string;
  uploadedAt: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  isSystem: boolean;
}

export const mockUser: User = {
  id: '1',
  email: 'alex@acme.com',
  name: 'Alex Johnson',
};

export const mockAccount: Account = {
  id: '1',
  name: 'Acme Corp',
  slug: 'acme-corp',
};

export const mockWorkspaces: Workspace[] = [
  { id: '1', name: 'US Store', slug: 'us-store', type: 'store', lastActivity: '2 hours ago', productsCount: 1243, membersCount: 8 },
  { id: '2', name: 'EU Store', slug: 'eu-store', type: 'store', lastActivity: '5 hours ago', productsCount: 876, membersCount: 5 },
  { id: '3', name: 'Acme Brand', slug: 'acme-brand', type: 'brand', lastActivity: '1 day ago', productsCount: 432, membersCount: 3 },
];

export const mockProducts: Product[] = [
  { id: '1', name: 'Classic Cotton T-Shirt', slug: 'classic-cotton-t-shirt', sku: 'TSH-001', status: 'active', type: 'variable', category: 'Apparel', variants: 12, updatedAt: '2026-03-07', price: 29.99, compareAtPrice: 39.99, costPrice: 12.00, description: 'A comfortable everyday cotton t-shirt available in multiple colors and sizes.', tags: ['cotton', 'basic', 'summer'], media: ['1', '2'] },
  { id: '2', name: 'Wireless Bluetooth Headphones', slug: 'wireless-bluetooth-headphones', sku: 'AUD-042', status: 'active', type: 'simple', category: 'Electronics', variants: 0, updatedAt: '2026-03-06', price: 89.99, costPrice: 35.00, weight: 0.25 },
  { id: '3', name: 'Organic Hand Cream', slug: 'organic-hand-cream', sku: 'BEA-107', status: 'draft', type: 'simple', category: 'Beauty', variants: 0, updatedAt: '2026-03-05', price: 14.99 },
  { id: '4', name: 'Running Shoes Pro', slug: 'running-shoes-pro', sku: 'SHO-023', status: 'active', type: 'variable', category: 'Footwear', variants: 18, updatedAt: '2026-03-04', price: 129.99, compareAtPrice: 159.99, costPrice: 55.00 },
  { id: '5', name: 'Digital Photography Course', slug: 'digital-photography-course', sku: 'DIG-001', status: 'active', type: 'digital', category: 'Education', variants: 0, updatedAt: '2026-03-03', price: 49.99, isDigital: true, digitalFileUrl: 'https://example.com/course.zip', downloadLimit: 3 },
  { id: '6', name: 'Leather Wallet', slug: 'leather-wallet', sku: 'ACC-055', status: 'archived', type: 'simple', category: 'Accessories', variants: 0, updatedAt: '2026-02-28', price: 39.99 },
  { id: '7', name: 'Yoga Mat Premium', slug: 'yoga-mat-premium', sku: 'FIT-012', status: 'draft', type: 'simple', category: 'Fitness', variants: 0, updatedAt: '2026-03-01', price: 59.99 },
  { id: '8', name: 'Smart Watch Band', slug: 'smart-watch-band', sku: 'ACC-089', status: 'active', type: 'variable', category: 'Accessories', variants: 6, updatedAt: '2026-03-07', price: 24.99 },
];

export const mockCategories: Category[] = [
  {
    id: '1', name: 'Apparel', slug: 'apparel', productCount: 156,
    children: [
      { id: '1a', name: 'T-Shirts', slug: 't-shirts', productCount: 45 },
      { id: '1b', name: 'Pants', slug: 'pants', productCount: 32 },
      { id: '1c', name: 'Jackets', slug: 'jackets', productCount: 28 },
    ],
  },
  {
    id: '2', name: 'Electronics', slug: 'electronics', productCount: 89,
    children: [
      { id: '2a', name: 'Audio', slug: 'audio', productCount: 34 },
      { id: '2b', name: 'Wearables', slug: 'wearables', productCount: 21 },
    ],
  },
  { id: '3', name: 'Beauty', slug: 'beauty', productCount: 67 },
  {
    id: '4', name: 'Footwear', slug: 'footwear', productCount: 43,
    children: [
      { id: '4a', name: 'Running', slug: 'running', productCount: 15 },
      { id: '4b', name: 'Casual', slug: 'casual', productCount: 28 },
    ],
  },
  { id: '5', name: 'Accessories', slug: 'accessories', productCount: 112 },
  { id: '6', name: 'Fitness', slug: 'fitness', productCount: 34 },
];

export const mockProductOptions: ProductOption[] = [
  { id: 'opt1', name: 'Size', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], position: 1 },
  { id: 'opt2', name: 'Color', values: ['Black', 'White', 'Navy', 'Red', 'Green', 'Gray'], position: 2 },
  { id: 'opt3', name: 'Material', values: ['Cotton', 'Polyester', 'Linen', 'Silk', 'Wool'], position: 3 },
  { id: 'opt4', name: 'Style', values: ['Regular', 'Slim Fit', 'Relaxed'], position: 4 },
];

export const mockAttributeGroups: AttributeGroup[] = [
  {
    id: '1', name: 'Specifications',
    attributes: [
      { id: 'a1', name: 'Weight', type: 'number', required: false, group: 'Specifications', displayOrder: 1 },
      { id: 'a2', name: 'Dimensions', type: 'text', required: false, group: 'Specifications', displayOrder: 2 },
      { id: 'a3', name: 'Material', type: 'select', required: true, group: 'Specifications', displayOrder: 3, options: ['Cotton', 'Polyester', 'Leather'] },
    ],
  },
  {
    id: '2', name: 'Shipping',
    attributes: [
      { id: 'a4', name: 'Shipping Weight', type: 'number', required: true, group: 'Shipping', displayOrder: 1 },
      { id: 'a5', name: 'Fragile', type: 'boolean', required: false, group: 'Shipping', displayOrder: 2 },
      { id: 'a6', name: 'Country of Origin', type: 'select', required: true, group: 'Shipping', displayOrder: 3, options: ['USA', 'China', 'India', 'Vietnam'] },
    ],
  },
  {
    id: '3', name: 'Marketing',
    attributes: [
      { id: 'a7', name: 'SEO Title', type: 'text', required: false, group: 'Marketing', displayOrder: 1 },
      { id: 'a8', name: 'SEO Description', type: 'textarea', required: false, group: 'Marketing', displayOrder: 2 },
      { id: 'a9', name: 'Product URL', type: 'url', required: false, group: 'Marketing', displayOrder: 3 },
    ],
  },
];

export const mockAccountMembers: Member[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex@acme.com', role: 'Account Owner', joinedAt: '2025-01-15' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@acme.com', role: 'Account Admin', joinedAt: '2025-02-20' },
  { id: '3', name: 'Marcus Rivera', email: 'marcus@acme.com', role: 'Account Member', joinedAt: '2025-06-10' },
  { id: '4', name: 'Emily Park', email: 'emily@acme.com', role: 'Account Member', joinedAt: '2025-08-05' },
];

export const mockWorkspaceMembers: Member[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex@acme.com', role: 'Owner', joinedAt: '2025-01-15' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@acme.com', role: 'Admin', joinedAt: '2025-02-20' },
  { id: '3', name: 'Marcus Rivera', email: 'marcus@acme.com', role: 'Editor', joinedAt: '2025-06-10' },
  { id: '4', name: 'Emily Park', email: 'emily@acme.com', role: 'Contributor', joinedAt: '2025-08-05' },
  { id: '5', name: 'James Wong', email: 'james@acme.com', role: 'Viewer', joinedAt: '2025-09-12' },
];

export const mockAuditLog: AuditEntry[] = [
  { id: '1', timestamp: '2026-03-07 14:32:00', user: 'Alex Johnson', action: 'Updated product', resource: 'Classic Cotton T-Shirt', workspace: 'US Store' },
  { id: '2', timestamp: '2026-03-07 13:15:00', user: 'Sarah Chen', action: 'Created category', resource: 'Summer Collection', workspace: 'US Store' },
  { id: '3', timestamp: '2026-03-07 11:45:00', user: 'Marcus Rivera', action: 'Uploaded media', resource: 'product-hero.jpg', workspace: 'EU Store' },
  { id: '4', timestamp: '2026-03-06 16:20:00', user: 'Emily Park', action: 'Deleted product', resource: 'Old Widget', workspace: 'US Store' },
  { id: '5', timestamp: '2026-03-06 10:00:00', user: 'Alex Johnson', action: 'Invited member', resource: 'james@acme.com', workspace: 'Acme Brand' },
];

export const mockApiKeys: ApiKey[] = [
  { id: '1', name: 'Production API', role: 'read-write', createdAt: '2025-10-01', lastUsed: '2026-03-07', expiry: '2027-10-01', prefix: 'pk_live_' },
  { id: '2', name: 'Staging API', role: 'read-write', createdAt: '2025-11-15', lastUsed: '2026-03-05', expiry: '2027-11-15', prefix: 'pk_test_' },
  { id: '3', name: 'Read-only Feed', role: 'read-only', createdAt: '2026-01-20', lastUsed: '2026-03-07', expiry: '2027-01-20', prefix: 'pk_ro_' },
];

export const mockMediaAssets: MediaAsset[] = [
  { id: '1', name: 'product-hero.jpg', url: '/placeholder.svg', type: 'image/jpeg', size: '2.4 MB', uploadedAt: '2026-03-07' },
  { id: '2', name: 'tshirt-front.png', url: '/placeholder.svg', type: 'image/png', size: '1.8 MB', uploadedAt: '2026-03-06' },
  { id: '3', name: 'headphones-side.jpg', url: '/placeholder.svg', type: 'image/jpeg', size: '3.1 MB', uploadedAt: '2026-03-05' },
  { id: '4', name: 'cream-packaging.png', url: '/placeholder.svg', type: 'image/png', size: '1.2 MB', uploadedAt: '2026-03-04' },
  { id: '5', name: 'shoes-lifestyle.jpg', url: '/placeholder.svg', type: 'image/jpeg', size: '4.5 MB', uploadedAt: '2026-03-03' },
  { id: '6', name: 'wallet-detail.jpg', url: '/placeholder.svg', type: 'image/jpeg', size: '2.0 MB', uploadedAt: '2026-03-02' },
  { id: '7', name: 'yoga-mat-top.png', url: '/placeholder.svg', type: 'image/png', size: '1.5 MB', uploadedAt: '2026-03-01' },
  { id: '8', name: 'watch-band-colors.jpg', url: '/placeholder.svg', type: 'image/jpeg', size: '2.8 MB', uploadedAt: '2026-02-28' },
];

export const accountRoles: Role[] = [
  { id: 'ar1', name: 'Account Owner', description: 'Full access to everything including billing and account deletion', permissions: ['*'], isSystem: true },
  { id: 'ar2', name: 'Account Admin', description: 'Can manage members, workspaces, and billing', permissions: ['workspaces.*', 'members.*', 'billing.read'], isSystem: true },
  { id: 'ar3', name: 'Account Member', description: 'Can access assigned workspaces', permissions: ['workspaces.read'], isSystem: true },
];

export const workspaceRoles: Role[] = [
  { id: 'wr1', name: 'Owner', description: 'Full workspace access including settings and deletion', permissions: ['*'], isSystem: true },
  { id: 'wr2', name: 'Admin', description: 'Manage workspace members, settings, and all resources', permissions: ['products.*', 'categories.*', 'media.*', 'members.*', 'settings.*'], isSystem: true },
  { id: 'wr3', name: 'Editor', description: 'Create and edit products, categories, and media', permissions: ['products.create', 'products.update', 'categories.*', 'media.*'], isSystem: true },
  { id: 'wr4', name: 'Contributor', description: 'Create draft products, upload media', permissions: ['products.create', 'media.upload'], isSystem: true },
  { id: 'wr5', name: 'Viewer', description: 'Read-only access to all resources', permissions: ['products.read', 'categories.read', 'media.read'], isSystem: true },
  { id: 'wr6', name: 'Publisher', description: 'Can publish and unpublish products', permissions: ['products.read', 'products.publish', 'channels.*'], isSystem: true },
];
