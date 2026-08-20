'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Product, Order, Category, ProductVariant } from '@/types/database';
import { useSettings } from '@/context/SettingsContext';
import { InvoiceModal } from '@/components/admin/InvoiceModal';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { Toast } from '@/components/ui/Toast';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { 
  ShoppingBag, 
  Package, 
  DollarSign, 
  Plus, 
  Edit, 
  Trash2, 
  LogOut, 
  Mail, 
  CheckCircle,
  RefreshCw,
  Search,
  Settings,
  Layers,
  Building2,
  Printer,
  ShieldCheck,
  MapPin,
  Phone,
  Sparkles,
  Tag,
  Star,
  Flame,
  Check,
  X,
  Image as ImageIcon
} from 'lucide-react';

const SIZE_PRESETS = ['30ml', '50ml', '100ml', '250ml', '500ml', '1 Liter'];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);
  const { refetchSettings } = useSettings();

  // FORCE STRICT LTR DIRECTION FOR ADMIN PANEL!
  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  }, []);

  const [activeTab, setActiveTab] = useState<
    'overview' | 'orders' | 'products' | 'categories' | 'distributors' | 'inquiries' | 'general'
  >('overview');

  // Master Data State
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [distributors, setDistributors] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);

  // General Settings State
  const [generalSettings, setGeneralSettings] = useState({
    company_name: 'Afrin Organic Oils (SMC-Private) Limited',
    company_address: 'Plot No. D-108, Civil Area, Okara Cantt, Okara, Punjab, Pakistan',
    company_phone: '0307-7771368',
    whatsapp_number: '923077771368',
    invoice_footer_notes: 'Thank you for choosing Afrin Organic Oils. Certified 100% Pure Cold-Pressed Botanical Oils.'
  });

  const [loading, setLoading] = useState(true);

  // Custom UI Feedback States
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Modal States
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [showDistributorModal, setShowDistributorModal] = useState(false);
  const [editingDistributor, setEditingDistributor] = useState<any | null>(null);

  // Advanced Product & Variants Form State
  const [productForm, setProductForm] = useState({
    sku: '',
    name_en: '',
    name_ur: '',
    category_slug: 'carrier-oils',
    regular_price: 950,
    sale_price: 850,
    stock_quantity: 100,
    status: 'in_stock' as 'in_stock' | 'out_of_stock',
    image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
    images: [] as string[],
    short_description_en: '',
    short_description_ur: '',
    full_description_en: '',
    full_description_ur: '',
    benefits_en: '',
    benefits_ur: '',
    usage_instructions_en: '',
    usage_instructions_ur: '',
    ingredients_en: '',
    ingredients_ur: '',
    is_featured: false,
    is_bestseller: false,
    is_new_arrival: false,
    variants: [] as ProductVariant[]
  });

  const [categoryForm, setCategoryForm] = useState({
    name_en: '',
    name_ur: '',
    image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80',
    product_count_display: 10,
    display_order: 1
  });

  const [distributorForm, setDistributorForm] = useState({
    city: 'Okara',
    name_en: '',
    name_ur: '',
    contact_person: '',
    phone: '0307-7771368',
    address_en: '',
    is_hub: false,
    display_order: 1
  });

  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_status', id: orderId, status })
      });
      const data = await res.json();
      if (data.success) {
        setToast({ message: `Order status updated to ${status.toUpperCase()}!`, type: 'success' });
        fetchMasterData();
      } else {
        setToast({ message: `Failed: ${data.error}`, type: 'error' });
      }
    } catch (err: any) {
      setToast({ message: `Error: ${err.message}`, type: 'error' });
    }
  };

  const handleDeleteOrder = (orderId: string, orderNumber: string) => {
    setConfirmState({
      isOpen: true,
      title: 'Delete Order',
      message: `Are you sure you want to delete order "${orderNumber}"?`,
      onConfirm: async () => {
        try {
          const res = await fetch('/api/admin/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete', id: orderId })
          });
          const data = await res.json();
          if (data.success) {
            setToast({ message: 'Order deleted successfully!', type: 'success' });
            fetchMasterData();
          } else {
            setToast({ message: `Failed: ${data.error}`, type: 'error' });
          }
        } catch (err: any) {
          setToast({ message: `Error: ${err.message}`, type: 'error' });
        } finally {
          setConfirmState((prev) => ({ ...prev, isOpen: false }));
        }
      }
    });
  };

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter === 'all') return true;
    return o.status?.toLowerCase() === orderStatusFilter.toLowerCase();
  });

  // Session Validation
  useEffect(() => {
    const session = localStorage.getItem('sulemani_admin_session');
    if (session !== 'authenticated') {
      router.push('/admin/login');
    } else {
      setAuthenticated(true);
      fetchMasterData();
    }
  }, [router]);

  const fetchMasterData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/data', { cache: 'no-store' });
      const data = await res.json();

      if (data.success) {
        setOrders(data.orders || []);
        setProducts(data.products || []);
        setCategories(data.categories || []);
        setDistributors(data.distributors || []);
        setContacts(data.contacts || []);

        if (data.settings && data.settings.length > 0) {
          const sMap: any = {};
          data.settings.forEach((s: any) => { sMap[s.key] = s.value; });
          setGeneralSettings((prev) => ({ ...prev, ...sMap }));
        }
      } else {
        setToast({ message: `Error: ${data.error}`, type: 'error' });
      }
    } catch (err: any) {
      setToast({ message: `Fetch Error: ${err.message}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('sulemani_admin_session');
    router.push('/admin/login');
  };

  // Category Operations
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const action = editingCategory ? 'update' : 'create';
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          id: editingCategory?.id,
          category: categoryForm
        })
      });

      const data = await res.json();
      if (data.success) {
        setToast({
          message: editingCategory ? 'Category updated!' : 'New Category created successfully!',
          type: 'success'
        });
        setShowCategoryModal(false);
        setEditingCategory(null);
        fetchMasterData();
      } else {
        setToast({ message: `Failed: ${data.error}`, type: 'error' });
      }
    } catch (err: any) {
      setToast({ message: `Error: ${err.message}`, type: 'error' });
    }
  };

  const handleDeleteCategory = (catId: string, name: string) => {
    setConfirmState({
      isOpen: true,
      title: 'Delete Category',
      message: `Are you sure you want to delete category "${name}"?`,
      onConfirm: async () => {
        try {
          const res = await fetch('/api/admin/categories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete', id: catId })
          });
          const data = await res.json();
          if (data.success) {
            setToast({ message: 'Category deleted!', type: 'success' });
            fetchMasterData();
          } else {
            setToast({ message: `Failed: ${data.error}`, type: 'error' });
          }
        } catch (err: any) {
          setToast({ message: `Error: ${err.message}`, type: 'error' });
        } finally {
          setConfirmState((prev) => ({ ...prev, isOpen: false }));
        }
      }
    });
  };

  // Product Operations
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const action = editingProduct ? 'update' : 'create';
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          id: editingProduct?.id,
          product: productForm
        })
      });

      const data = await res.json();
      if (data.success) {
        setToast({
          message: editingProduct ? 'Product updated!' : 'New Product created successfully!',
          type: 'success'
        });
        setShowProductModal(false);
        setEditingProduct(null);
        fetchMasterData();
      } else {
        setToast({ message: `Failed: ${data.error}`, type: 'error' });
      }
    } catch (err: any) {
      setToast({ message: `Error: ${err.message}`, type: 'error' });
    }
  };

  const handleDeleteProduct = (prodId: string, name: string) => {
    setConfirmState({
      isOpen: true,
      title: 'Delete Product',
      message: `Are you sure you want to delete product "${name}"?`,
      onConfirm: async () => {
        try {
          const res = await fetch('/api/admin/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete', id: prodId })
          });
          const data = await res.json();
          if (data.success) {
            setToast({ message: 'Product deleted!', type: 'success' });
            fetchMasterData();
          } else {
            setToast({ message: `Failed: ${data.error}`, type: 'error' });
          }
        } catch (err: any) {
          setToast({ message: `Error: ${err.message}`, type: 'error' });
        } finally {
          setConfirmState((prev) => ({ ...prev, isOpen: false }));
        }
      }
    });
  };

  // Size Variant Helper Actions
  const handleAddVariant = (presetSize?: string) => {
    const newVariant: ProductVariant = {
      size: presetSize || '100ml',
      price: productForm.regular_price || 950,
      sale_price: productForm.sale_price || 850,
      sku: `${productForm.sku || 'AFR'}-${(productForm.variants?.length || 0) + 1}`,
      stock_quantity: 50,
      status: 'in_stock'
    };
    setProductForm({
      ...productForm,
      variants: [...(productForm.variants || []), newVariant]
    });
  };

  const handleUpdateVariant = (index: number, updated: Partial<ProductVariant>) => {
    const list = [...(productForm.variants || [])];
    list[index] = { ...list[index], ...updated };
    setProductForm({ ...productForm, variants: list });
  };

  const handleRemoveVariant = (index: number) => {
    const list = [...(productForm.variants || [])];
    list.splice(index, 1);
    setProductForm({ ...productForm, variants: list });
  };

  // Image Helper Actions
  const handleAddImage = (url: string) => {
    if (!url) return;
    const currentImages = productForm.images || [];
    if (!currentImages.includes(url)) {
      setProductForm({
        ...productForm,
        image_url: productForm.image_url || url,
        images: [...currentImages, url]
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    const list = [...(productForm.images || [])];
    list.splice(index, 1);
    setProductForm({
      ...productForm,
      image_url: list[0] || '',
      images: list
    });
  };

  // Distributor Operations
  const handleSaveDistributor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const action = editingDistributor ? 'update' : 'create';
      const res = await fetch('/api/admin/distributors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          id: editingDistributor?.id,
          distributor: distributorForm
        })
      });

      const data = await res.json();
      if (data.success) {
        setToast({
          message: editingDistributor ? 'Distributor updated!' : 'New Distributor added!',
          type: 'success'
        });
        setShowDistributorModal(false);
        setEditingDistributor(null);
        fetchMasterData();
      } else {
        setToast({ message: `Failed: ${data.error}`, type: 'error' });
      }
    } catch (err: any) {
      setToast({ message: `Error: ${err.message}`, type: 'error' });
    }
  };

  const handleDeleteDistributor = (distId: string, name: string) => {
    setConfirmState({
      isOpen: true,
      title: 'Delete Distributor Hub',
      message: `Are you sure you want to delete distributor "${name}"?`,
      onConfirm: async () => {
        try {
          const res = await fetch('/api/admin/distributors', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete', id: distId })
          });
          const data = await res.json();
          if (data.success) {
            setToast({ message: 'Distributor deleted!', type: 'success' });
            fetchMasterData();
          } else {
            setToast({ message: `Failed: ${data.error}`, type: 'error' });
          }
        } catch (err: any) {
          setToast({ message: `Error: ${err.message}`, type: 'error' });
        } finally {
          setConfirmState((prev) => ({ ...prev, isOpen: false }));
        }
      }
    });
  };

  // General Settings Save
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: generalSettings })
      });
      const data = await res.json();
      if (data.success) {
        setToast({ message: 'Settings saved & updated!', type: 'success' });
        refetchSettings();
      } else {
        setToast({ message: `Failed: ${data.error}`, type: 'error' });
      }
    } catch (err: any) {
      setToast({ message: `Error: ${err.message}`, type: 'error' });
    }
  };

  if (!authenticated) return null;

  const totalRevenue = orders.reduce((sum, o) => sum + (o.grand_total || 0), 0);

  return (
    <div dir="ltr" lang="en" className="min-h-screen bg-[#F8FAFC] font-sans text-[#1A201C] flex flex-col notranslate" translate="no">
      
      {/* Toast Feedback */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        onConfirm={confirmState.onConfirm}
        onCancel={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          companyDetails={generalSettings}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}

      {/* Top Administrative Header */}
      <header className="bg-white text-slate-900 py-3.5 px-6 border-b border-[#E5EAF2] flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <img src="/afrin-logo-header.png" alt="AFRIN Logo" className="h-9 w-auto object-contain" />
          <div>
            <h1 className="font-serif text-lg font-bold text-[#0F172A] leading-none">
              Afrin Organic Oils Admin Control Suite
            </h1>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
              Okara Manufactory & Management Portal
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchMasterData}
            className="bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 text-xs font-bold cursor-pointer shadow-xs shadow-blue-500/15"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>

          <button
            onClick={handleLogout}
            className="bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Dashboard Main Body */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Left Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-white text-slate-800 p-4 border-r border-[#E5EAF2] space-y-2">
          
          <nav className="space-y-1.5 text-xs font-bold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeTab === 'overview' ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs' : 'hover:bg-[#F2F8FF] hover:text-[#3B82F6] text-slate-700'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeTab === 'orders' ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs' : 'hover:bg-[#F2F8FF] hover:text-[#3B82F6] text-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4" />
                <span>Customer Orders</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'orders' ? 'bg-blue-700 text-white' : 'bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF]'
              }`}>
                {orders.length}
              </span>
            </button>

            {/* Products Tab */}
            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeTab === 'products' ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs' : 'hover:bg-[#F2F8FF] hover:text-[#3B82F6] text-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4" />
                <span>Products</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'products' ? 'bg-blue-700 text-white' : 'bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF]'
              }`}>
                {products.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('categories')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeTab === 'categories' ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs' : 'hover:bg-[#F2F8FF] hover:text-[#3B82F6] text-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4" />
                <span>Categories</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'categories' ? 'bg-blue-700 text-white' : 'bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF]'
              }`}>
                {categories.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('distributors')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeTab === 'distributors' ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs' : 'hover:bg-[#F2F8FF] hover:text-[#3B82F6] text-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4" />
                <span>Distributors & Outlets</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'distributors' ? 'bg-blue-700 text-white' : 'bg-[#E8F2FF] text-[#2563EB] border border-[#DCEBFF]'
              }`}>
                {distributors.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('general')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeTab === 'general' ? 'bg-gradient-to-r from-[#4F86F7] to-[#3B82F6] text-white shadow-xs' : 'hover:bg-[#F2F8FF] hover:text-[#3B82F6] text-slate-700'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Site & Contact Settings</span>
            </button>
          </nav>
        </aside>

        {/* Right Tab Content View */}
        <main className="flex-1 p-6 space-y-6 overflow-x-hidden">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-[#0F172A]">
                Dashboard Overview
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>TOTAL ORDERS</span>
                    <Package className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-3xl font-serif font-black text-[#0F172A]">
                    {orders.length}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>TOTAL PRODUCTS</span>
                    <ShoppingBag className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-3xl font-serif font-black text-[#0F172A]">
                    {products.length}
                  </div>
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>CATEGORIES</span>
                    <Layers className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-3xl font-serif font-black text-[#0F172A]">
                    {categories.length}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>TOTAL REVENUE</span>
                    <DollarSign className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-3xl font-serif font-black text-blue-600">
                    PKR {totalRevenue.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Recent Orders List */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#0F172A]">
                  Recent Customer Orders
                </h3>
                {orders.length === 0 ? (
                  <p className="text-xs text-slate-500">No orders recorded yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                          <th className="p-3">Order #</th>
                          <th className="p-3">Customer</th>
                          <th className="p-3">Phone</th>
                          <th className="p-3">Total</th>
                          <th className="p-3">Payment</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((o) => (
                          <tr key={o.id} className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="p-3 font-mono font-bold text-blue-600">{o.order_number}</td>
                            <td className="p-3 font-bold text-slate-900">{o.customer_name}</td>
                            <td className="p-3 font-mono text-slate-600">📞 {o.customer_phone}</td>
                            <td className="p-3 font-bold text-blue-600">PKR {o.grand_total}</td>
                            <td className="p-3 uppercase font-mono text-[10px] text-slate-600">{o.payment_method}</td>
                            <td className="p-3">
                              <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-[10px] uppercase border border-blue-200">
                                {o.status}
                              </span>
                            </td>
                            <td className="p-3">
                              <button
                                onClick={() => setSelectedInvoiceOrder(o)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <Printer className="w-3 h-3 text-blue-200" /> Print Invoice
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: CUSTOMER ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#0F172A]">
                    Customer Orders Management ({orders.length})
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">View, filter, update order statuses, and print receipts</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white focus:outline-none focus:border-blue-600 text-slate-800"
                  >
                    <option value="all">All Statuses ({orders.length})</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
                  <Package className="w-12 h-12 text-blue-600 mx-auto opacity-70" />
                  <h3 className="font-serif font-bold text-base text-[#0F172A]">No Customer Orders Found</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">Orders placed by customers will appear here automatically in real time.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((o) => {
                    const address = (o.shipping_address || {}) as any;
                    const addressText = typeof o.shipping_address === 'string'
                      ? o.shipping_address
                      : `${address.address_line_1 || address.address || 'Address'}, ${address.city || ''}`;

                    return (
                      <div key={o.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-sm text-blue-600">{o.order_number}</span>
                              <span className="text-[11px] font-mono text-slate-400">({new Date(o.created_at || Date.now()).toLocaleString()})</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                              <span className="font-bold text-slate-900">{o.customer_name}</span>
                              <span className="text-slate-500 font-mono">📞 {o.customer_phone}</span>
                              {o.customer_email && <span className="text-slate-500 font-mono">✉️ {o.customer_email}</span>}
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <select
                              value={o.status}
                              onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                              className="p-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-blue-50 text-blue-900 focus:outline-none focus:border-blue-600"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>

                            <button
                              onClick={() => setSelectedInvoiceOrder(o)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-colors cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5 text-blue-200" /> Print Slip
                            </button>

                            <button
                              onClick={() => handleDeleteOrder(o.id, o.order_number)}
                              className="bg-rose-50 hover:bg-rose-100 text-rose-700 p-1.5 rounded-xl text-xs font-bold cursor-pointer"
                              title="Delete Order"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Order Items & Address Summary */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                          <div className="md:col-span-2 space-y-2">
                            <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">Order Items:</span>
                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5">
                              {o.order_items && o.order_items.length > 0 ? (
                                o.order_items.map((item: any, idx: number) => (
                                  <div key={idx} className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-900">{item.name}</span>
                                    <div className="space-x-3">
                                      <span className="text-slate-500 font-mono">Qty: {item.quantity} × PKR {item.unit_price || item.selected_price}</span>
                                      <span className="font-bold text-blue-600">PKR {item.line_total || ((item.unit_price || item.selected_price || 0) * item.quantity)}</span>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <span className="text-slate-500 italic">100% Pure Cold-Pressed Organic Oils Order</span>
                              )}
                            </div>
                          </div>

                          <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
                            <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">Delivery & Payment:</span>
                            <p className="text-slate-800 font-medium">📍 {addressText}</p>
                            <p className="text-slate-600 font-semibold pt-1">Payment: <span className="uppercase text-blue-600 font-bold">{o.payment_method || 'COD'}</span></p>
                            <div className="pt-2 border-t border-slate-200 flex justify-between font-serif font-bold text-sm text-[#0F172A]">
                              <span>Grand Total:</span>
                              <span className="text-blue-600">PKR {o.grand_total.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PRODUCTS (Renamed from Oil Catalogue) */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#0F172A]">
                    Products Management ({products.length})
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">Manage size variants, pricing, stock, images, & botanical details</p>
                </div>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setProductForm({
                      sku: `AFR-${Date.now().toString().slice(-4)}`,
                      name_en: '',
                      name_ur: '',
                      category_slug: categories[0]?.slug_en || 'essential-oils',
                      regular_price: 950,
                      sale_price: 850,
                      stock_quantity: 100,
                      status: 'in_stock',
                      image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
                      images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80'],
                      short_description_en: '',
                      short_description_ur: '',
                      full_description_en: '',
                      full_description_ur: '',
                      benefits_en: '',
                      benefits_ur: '',
                      usage_instructions_en: '',
                      usage_instructions_ur: '',
                      ingredients_en: '',
                      ingredients_ur: '',
                      is_featured: false,
                      is_bestseller: false,
                      is_new_arrival: false,
                      variants: [
                        { size: '100ml', price: 950, sale_price: 850, sku: `AFR-100`, stock_quantity: 50, status: 'in_stock' }
                      ]
                    });
                    setShowProductModal(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add New Product
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="relative h-44 rounded-xl overflow-hidden bg-slate-100">
                        <img src={p.image_url} alt={p.name_en} className="w-full h-full object-cover" />
                        
                        {/* Badges Overlay */}
                        <div className="absolute top-2 left-2 flex flex-col gap-1">
                          {p.is_bestseller && (
                            <span className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase shadow">
                              Best Seller
                            </span>
                          )}
                          {p.is_featured && (
                            <span className="bg-[#EAF3FF] text-blue-700 border border-blue-200 text-[9px] font-black px-2 py-0.5 rounded-full uppercase shadow-sm">
                              Featured
                            </span>
                          )}
                          {p.is_new_arrival && (
                            <span className="bg-sky-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase shadow">
                              New Arrival
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="bg-blue-50 text-blue-600 font-extrabold text-[10px] px-2 py-0.5 rounded border border-blue-200 uppercase">
                          {p.category_slug || 'General'}
                        </span>
                        <h4 className="font-serif font-bold text-sm text-[#0F172A] mt-1.5">{p.name_en}</h4>
                        <p className="text-xs text-slate-500 font-semibold">{p.name_ur}</p>

                        {/* Variants Count & Prices */}
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 text-xs font-bold">
                          <span className="text-blue-600">
                            PKR {p.sale_price || p.regular_price}
                          </span>
                          <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-mono">
                            {p.variants && p.variants.length > 0 ? `${p.variants.length} Sizes` : '1 Size'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setEditingProduct(p);
                          setProductForm({
                            sku: p.sku || '',
                            name_en: p.name_en || '',
                            name_ur: p.name_ur || '',
                            category_slug: p.category_slug || 'carrier-oils',
                            regular_price: p.regular_price || 950,
                            sale_price: p.sale_price || 850,
                            stock_quantity: p.stock_quantity || 100,
                            status: p.status === 'out_of_stock' ? 'out_of_stock' : 'in_stock',
                            image_url: p.image_url || '',
                            images: p.images || p.gallery_urls || (p.image_url ? [p.image_url] : []),
                            short_description_en: p.short_description_en || '',
                            short_description_ur: p.short_description_ur || '',
                            full_description_en: p.full_description_en || p.description_en || '',
                            full_description_ur: p.full_description_ur || p.description_ur || '',
                            benefits_en: p.benefits_en || '',
                            benefits_ur: p.benefits_ur || '',
                            usage_instructions_en: p.usage_instructions_en || p.usage_en || '',
                            usage_instructions_ur: p.usage_instructions_ur || p.usage_ur || '',
                            ingredients_en: p.ingredients_en || p.ingredients_text_en || '',
                            ingredients_ur: p.ingredients_ur || p.ingredients_text_ur || '',
                            is_featured: Boolean(p.is_featured),
                            is_bestseller: Boolean(p.is_bestseller || p.is_best_seller),
                            is_new_arrival: Boolean(p.is_new_arrival),
                            variants: p.variants || [
                              { size: '100ml', price: p.regular_price || 950, sale_price: p.sale_price || 850, sku: p.sku || 'AFR', stock_quantity: p.stock_quantity || 100, status: 'in_stock' }
                            ]
                          });
                          setShowProductModal(true);
                        }}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold py-1.5 rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <Edit className="w-3 h-3" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.id, p.name_en)}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold px-2.5 py-1.5 rounded flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-[#0F172A]">
                  Product Categories ({categories.length})
                </h2>
                <button
                  onClick={() => {
                    setEditingCategory(null);
                    setCategoryForm({
                      name_en: '',
                      name_ur: '',
                      image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80',
                      product_count_display: 10,
                      display_order: categories.length + 1
                    });
                    setShowCategoryModal(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add New Category
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {categories.map((c) => (
                  <div key={c.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                    <div className="h-32 rounded-xl overflow-hidden bg-slate-100">
                      <img src={c.image_url || ''} alt={c.name_en} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[#0F172A]">{c.name_en}</h4>
                      <p className="text-xs text-slate-500 font-semibold">{c.name_ur}</p>
                      <span className="text-[10px] font-mono text-slate-400 block mt-1">Slug: {c.slug_en}</span>
                    </div>
                    <div className="flex gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setEditingCategory(c);
                          setCategoryForm({
                            name_en: c.name_en,
                            name_ur: c.name_ur,
                            image_url: c.image_url || '',
                            product_count_display: c.product_count_display || 10,
                            display_order: c.display_order || 1
                          });
                          setShowCategoryModal(true);
                        }}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold py-1.5 rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <Edit className="w-3 h-3" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(c.id, c.name_en)}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold px-2.5 py-1.5 rounded flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: DISTRIBUTORS */}
          {activeTab === 'distributors' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-[#0F172A]">
                  Trade Outlets & Regional Distributors ({distributors.length})
                </h2>
                <button
                  onClick={() => {
                    setEditingDistributor(null);
                    setDistributorForm({
                      city: 'Okara',
                      name_en: '',
                      name_ur: '',
                      contact_person: '',
                      phone: '0307-7771368',
                      address_en: '',
                      is_hub: false,
                      display_order: distributors.length + 1
                    });
                    setShowDistributorModal(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add Distributor Hub
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {distributors.map((d) => (
                  <div key={d.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="bg-blue-50 text-blue-600 font-bold text-xs px-2.5 py-1 rounded border border-blue-200">
                        {d.city}
                      </span>
                      {d.is_hub && <span className="bg-[#EAF3FF] text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded">Main HQ</span>}
                    </div>
                    <h4 className="font-serif font-bold text-base text-[#0F172A]">{d.name_en}</h4>
                    <p className="text-xs text-slate-600 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-blue-600" /> {d.phone} ({d.contact_person})</p>
                    <p className="text-xs text-slate-500 flex items-start gap-1.5"><MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" /> {d.address_en}</p>

                    <div className="flex gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setEditingDistributor(d);
                          setDistributorForm({
                            city: d.city || 'Okara',
                            name_en: d.name_en || '',
                            name_ur: d.name_ur || d.name_en || '',
                            contact_person: d.contact_person || '',
                            phone: d.phone || '0307-7771368',
                            address_en: d.address_en || '',
                            is_hub: Boolean(d.is_hub),
                            display_order: d.display_order || 1
                          });
                          setShowDistributorModal(true);
                        }}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold py-1.5 rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <Edit className="w-3 h-3" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteDistributor(d.id, d.name_en)}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold px-2.5 py-1.5 rounded flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: GENERAL SETTINGS */}
          {activeTab === 'general' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6 max-w-2xl">
              <h2 className="font-serif text-xl font-bold text-[#0F172A] border-b border-slate-100 pb-3">
                Storefront & Contact Settings
              </h2>
              <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Company Name</label>
                  <input
                    type="text"
                    value={generalSettings.company_name}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, company_name: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Okara Factory & Address</label>
                  <input
                    type="text"
                    value={generalSettings.company_address}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, company_address: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Helpline Phone</label>
                    <input
                      type="text"
                      value={generalSettings.company_phone}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, company_phone: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">WhatsApp Order Number</label>
                    <input
                      type="text"
                      value={generalSettings.whatsapp_number}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, whatsapp_number: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Invoice Footer Note</label>
                  <textarea
                    rows={3}
                    value={generalSettings.invoice_footer_notes}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, invoice_footer_notes: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-serif font-bold text-xs py-3 px-6 rounded-xl shadow cursor-pointer transition-colors"
                >
                  Save All Settings
                </button>
              </form>
            </div>
          )}

        </main>
      </div>

      {/* CATEGORY MODAL */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 border border-slate-200">
            <h3 className="font-serif text-lg font-bold text-[#0F172A] border-b border-slate-100 pb-2">
              {editingCategory ? 'Edit Category' : 'Create New Category'}
            </h3>
            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Category Name (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Carrier Oils"
                  value={categoryForm.name_en}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name_en: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Category Name (Urdu)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. کیریئر آئلز"
                  value={categoryForm.name_ur}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name_ur: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                />
              </div>

              <ImageUploader
                label="Category Cover Image"
                value={categoryForm.image_url}
                onChange={(url) => setCategoryForm({ ...categoryForm, image_url: url })}
              />

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCategoryModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold cursor-pointer hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-extrabold shadow cursor-pointer transition-colors"
                >
                  {editingCategory ? 'Update' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADVANCED PRODUCT & MULTI-VARIANTS MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl space-y-6 border border-slate-200 my-auto">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#0F172A]">
                  {editingProduct ? 'Edit Product Management' : 'Add New Product'}
                </h3>
                <p className="text-xs text-slate-500">Configure size/volume variants, prices, images, and botanical details</p>
              </div>
              <button 
                onClick={() => setShowProductModal(false)}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-6 text-xs">
              
              {/* SECTION 1: BASIC INFORMATION */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <h4 className="font-serif font-bold text-sm text-[#0F172A] flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-blue-600" /> Basic Product Details
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Product SKU</label>
                    <input
                      type="text"
                      required
                      value={productForm.sku}
                      onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Product Category</label>
                    <select
                      value={productForm.category_slug}
                      onChange={(e) => setProductForm({ ...productForm, category_slug: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug_en}>{c.name_en}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Product Title (English)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Afrin Pure Sweet Almond Oil"
                      value={productForm.name_en}
                      onChange={(e) => setProductForm({ ...productForm, name_en: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Product Title (Urdu)</label>
                    <input
                      type="text"
                      placeholder="e.g. آفرین خالص سویٹ بادام روغن"
                      value={productForm.name_ur}
                      onChange={(e) => setProductForm({ ...productForm, name_ur: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: BADGES & WEBSITE DISPLAY TOGGLES */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <h4 className="font-serif font-bold text-sm text-[#0F172A] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-600" /> Website Display Badges & Highlights
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200 cursor-pointer hover:border-blue-600">
                    <input
                      type="checkbox"
                      checked={productForm.is_featured}
                      onChange={(e) => setProductForm({ ...productForm, is_featured: e.target.checked })}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="font-bold text-slate-800 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-blue-500" /> Featured Product
                    </span>
                  </label>

                  <label className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200 cursor-pointer hover:border-blue-600">
                    <input
                      type="checkbox"
                      checked={productForm.is_bestseller}
                      onChange={(e) => setProductForm({ ...productForm, is_bestseller: e.target.checked })}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="font-bold text-slate-800 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-rose-500" /> Best Seller
                    </span>
                  </label>

                  <label className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-200 cursor-pointer hover:border-blue-600">
                    <input
                      type="checkbox"
                      checked={productForm.is_new_arrival}
                      onChange={(e) => setProductForm({ ...productForm, is_new_arrival: e.target.checked })}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="font-bold text-slate-800 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-sky-500" /> New Arrival
                    </span>
                  </label>
                </div>
              </div>

              {/* SECTION 3: MULTI-VARIANTS (SIZE / VOLUME) */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#0F172A] flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-blue-600" /> Size / Volume Variants ({productForm.variants?.length || 0})
                    </h4>
                    <p className="text-[11px] text-slate-500">Configure prices, sale prices, SKUs, and stock for each size</p>
                  </div>

                  {/* Add Variant Quick Preset Buttons */}
                  <div className="flex items-center gap-1 flex-wrap">
                    {SIZE_PRESETS.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => handleAddVariant(sz)}
                        className="bg-white hover:bg-blue-600 hover:text-white text-[#0F172A] border border-blue-200 px-2.5 py-1 rounded-lg font-bold text-[10px] transition-colors cursor-pointer"
                      >
                        + {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Variants List Table / Cards */}
                {(!productForm.variants || productForm.variants.length === 0) ? (
                  <div className="bg-white p-4 rounded-xl text-center border border-slate-200 text-slate-500 space-y-2">
                    <p>No size variants added yet.</p>
                    <button
                      type="button"
                      onClick={() => handleAddVariant('100ml')}
                      className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700"
                    >
                      + Add Default 100ml Variant
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {productForm.variants.map((v, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm space-y-2">
                        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 items-center">
                          
                          {/* Size */}
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 block">Size / Vol</label>
                            <input
                              type="text"
                              required
                              value={v.size}
                              onChange={(e) => handleUpdateVariant(idx, { size: e.target.value })}
                              className="w-full p-1.5 border border-slate-300 rounded-lg font-bold text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                            />
                          </div>

                          {/* Regular Price */}
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 block">Regular Price (PKR)</label>
                            <input
                              type="number"
                              required
                              value={v.price}
                              onChange={(e) => handleUpdateVariant(idx, { price: Number(e.target.value) })}
                              className="w-full p-1.5 border border-slate-300 rounded-lg font-medium text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                            />
                          </div>

                          {/* Sale Price */}
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 block">Sale Price (PKR)</label>
                            <input
                              type="number"
                              value={v.sale_price || ''}
                              onChange={(e) => handleUpdateVariant(idx, { sale_price: e.target.value ? Number(e.target.value) : null })}
                              className="w-full p-1.5 border border-slate-300 rounded-lg font-medium text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                            />
                          </div>

                          {/* Variant SKU */}
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 block">Variant SKU</label>
                            <input
                              type="text"
                              value={v.sku || ''}
                              onChange={(e) => handleUpdateVariant(idx, { sku: e.target.value })}
                              className="w-full p-1.5 border border-slate-300 rounded-lg font-mono text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                            />
                          </div>

                          {/* Stock Qty */}
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 block">Stock Qty</label>
                            <input
                              type="number"
                              value={v.stock_quantity}
                              onChange={(e) => handleUpdateVariant(idx, { stock_quantity: Number(e.target.value) })}
                              className="w-full p-1.5 border border-slate-300 rounded-lg font-medium text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                            />
                          </div>

                          {/* Status & Delete */}
                          <div className="flex items-center gap-1 pt-3 sm:pt-0">
                            <select
                              value={v.status}
                              onChange={(e) => handleUpdateVariant(idx, { status: e.target.value as any })}
                              className="flex-1 p-1.5 border border-slate-300 rounded-lg font-bold text-[10px] focus:outline-none focus:border-blue-600 text-slate-900"
                            >
                              <option value="in_stock">In Stock</option>
                              <option value="out_of_stock">Out of Stock</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => handleRemoveVariant(idx)}
                              className="text-rose-600 hover:text-rose-800 p-1.5 rounded-lg bg-rose-50 cursor-pointer"
                              title="Delete Variant"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SECTION 4: MULTIPLE PRODUCT IMAGES GALLERY */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <h4 className="font-serif font-bold text-sm text-[#0F172A] flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-blue-600" /> Product Image Gallery
                </h4>

                <ImageUploader
                  label="Upload / Add Product Photo"
                  value=""
                  onChange={(url) => handleAddImage(url)}
                />

                {/* Display Current Images */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {(productForm.images || []).map((imgUrl, i) => (
                    <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-blue-200 shadow-sm group">
                      <img src={imgUrl} alt={`Product ${i}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        className="absolute top-1 right-1 bg-rose-600 text-white rounded-full p-0.5 shadow cursor-pointer opacity-90 hover:opacity-100"
                        title="Remove Image"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 5: BOTANICAL DETAILS (BENEFITS, USAGE, INGREDIENTS) */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <h4 className="font-serif font-bold text-sm text-[#0F172A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" /> Botanical Details, Benefits & Instructions
                </h4>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Short Description (English)</label>
                  <input
                    type="text"
                    placeholder="Brief 1-line product highlight"
                    value={productForm.short_description_en}
                    onChange={(e) => setProductForm({ ...productForm, short_description_en: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Full Description</label>
                  <textarea
                    rows={3}
                    placeholder="Full product story and manufactory details"
                    value={productForm.full_description_en}
                    onChange={(e) => setProductForm({ ...productForm, full_description_en: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Product Benefits</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Deep hair nourishment..."
                      value={productForm.benefits_en}
                      onChange={(e) => setProductForm({ ...productForm, benefits_en: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Usage Instructions</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Apply 4-5 drops on scalp..."
                      value={productForm.usage_instructions_en}
                      onChange={(e) => setProductForm({ ...productForm, usage_instructions_en: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Ingredients</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. 100% Pure Sweet Almond Oil"
                      value={productForm.ingredients_en}
                      onChange={(e) => setProductForm({ ...productForm, ingredients_en: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* MODAL ACTIONS */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-extrabold shadow cursor-pointer transition-colors"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* DISTRIBUTOR MODAL */}
      {showDistributorModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 border border-slate-200 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="font-serif font-bold text-xl text-[#0F172A]">
                {editingDistributor ? 'Edit Distributor Hub' : 'Add New Trade Outlet / Regional Distributor'}
              </h3>
              <button
                onClick={() => setShowDistributorModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDistributor} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">City Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lahore, Karachi, Multan"
                    value={distributorForm.city}
                    onChange={(e) => setDistributorForm({ ...distributorForm, city: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Contact Person / Manager</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chaudhry Usman Traders"
                    value={distributorForm.contact_person}
                    onChange={(e) => setDistributorForm({ ...distributorForm, contact_person: e.target.value })}
                    className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Outlet / Distributor Hub Title (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lahore Central Wholesale & Trader Hub"
                  value={distributorForm.name_en}
                  onChange={(e) => setDistributorForm({ ...distributorForm, name_en: e.target.value })}
                  className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Helpline Phone Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 0300-4567891"
                  value={distributorForm.phone}
                  onChange={(e) => setDistributorForm({ ...distributorForm, phone: e.target.value })}
                  className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Physical Address</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Full street address and market location"
                  value={distributorForm.address_en}
                  onChange={(e) => setDistributorForm({ ...distributorForm, address_en: e.target.value })}
                  className="w-full p-3 border border-slate-300 rounded-xl font-medium focus:outline-none focus:border-blue-600 text-slate-900"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_hub"
                  checked={distributorForm.is_hub}
                  onChange={(e) => setDistributorForm({ ...distributorForm, is_hub: e.target.checked })}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="is_hub" className="font-bold text-slate-700 cursor-pointer">
                  Mark as Main Manufactory HQ Hub
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowDistributorModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-extrabold shadow cursor-pointer transition-colors"
                >
                  {editingDistributor ? 'Save Changes' : 'Create Distributor Hub'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
