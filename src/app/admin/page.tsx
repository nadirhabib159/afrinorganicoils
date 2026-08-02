'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Product, Order, Category, Book } from '@/types/database';
import { useSettings } from '@/context/SettingsContext';
import { InvoiceModal } from '@/components/admin/InvoiceModal';
import { AppointmentSlipModal } from '@/components/admin/AppointmentSlipModal';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { MultiImageUploader } from '@/components/admin/MultiImageUploader';
import { Toast } from '@/components/ui/Toast';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { 
  ShoppingBag, 
  Package, 
  Users, 
  DollarSign, 
  Plus, 
  Edit, 
  Trash2, 
  LogOut, 
  Calendar, 
  Mail, 
  CheckCircle,
  RefreshCw,
  Search,
  FileText,
  Settings,
  BookOpen,
  Video,
  BarChart3,
  Layers,
  Sparkles,
  Phone,
  MessageCircle,
  Truck,
  Printer
} from 'lucide-react';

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
    'overview' | 'orders' | 'products' | 'categories' | 'books' | 'book_orders' | 'appointments' | 'inquiries' | 'blogs' | 'videos' | 'delivery_locations' | 'general' | 'analytics'
  >('overview');

  // Master Data State
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [bookOrders, setBookOrders] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [deliveryLocations, setDeliveryLocations] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any[]>([]);

  // General Contact Settings State
  const [generalSettings, setGeneralSettings] = useState({
    company_name: 'Yaseen Dawa Khana Dunyapur',
    company_address: 'Main Bazar, Dunyapur, District Lodhran, Punjab, Pakistan',
    company_phone: '+92 300 1234567',
    whatsapp_number: '923447014392',
    invoice_footer_notes: 'Thank you for choosing Yaseen Dawa Khana Dunyapur. Pure Unani Herbal Medicine Since 1929.'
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
  const [selectedAppointmentSlip, setSelectedAppointmentSlip] = useState<any | null>(null);

  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [showCategoryModal, setShowCategoryModal] = useState(false);

  const [showBookModal, setShowBookModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState<any | null>(null);

  const [showVideoModal, setShowVideoModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState<any | null>(null);

  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [editingBookOrder, setEditingBookOrder] = useState<any | null>(null);

  // Form States
  const [productForm, setProductForm] = useState<{
    sku: string;
    name_en: string;
    name_ur: string;
    regular_price: number;
    sale_price: number;
    stock_quantity: number;
    category_slug: string;
    image_url: string;
    gallery_urls: string[];
    short_description_en: string;
    short_description_ur: string;
    benefits_en: string;
    benefits_ur: string;
    usage_en: string;
    usage_ur: string;
    enable_variants: boolean;
    variants: Array<{
      id: string;
      title_en: string;
      title_ur: string;
      regular_price: number;
      sale_price: number;
    }>;
  }>({
    sku: '',
    name_en: '',
    name_ur: '',
    regular_price: 500,
    sale_price: 300,
    stock_quantity: 100,
    category_slug: 'general-wellness',
    image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
    gallery_urls: [],
    short_description_en: '',
    short_description_ur: '',
    benefits_en: '',
    benefits_ur: '',
    usage_en: '',
    usage_ur: '',
    enable_variants: false,
    variants: [
      { id: 'v1', title_en: 'Small (50g)', title_ur: 'چھوٹا (50 گرام)', regular_price: 350, sale_price: 300 },
      { id: 'v2', title_en: 'Medium (100g)', title_ur: 'درمیانہ (100 گرام)', regular_price: 650, sale_price: 550 },
      { id: 'v3', title_en: 'Large (250g)', title_ur: 'بڑا (250 گرام)', regular_price: 1400, sale_price: 1200 }
    ]
  });

  const [categoryForm, setCategoryForm] = useState({
    name_en: '',
    name_ur: '',
    image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80',
    product_count_display: 10
  });

  const [bookForm, setBookForm] = useState<{
    title_en: string;
    title_ur: string;
    author_en: string;
    author_ur: string;
    price: number;
    sale_price: number;
    category_slug: string;
    format: string;
    image_url: string;
    gallery_urls: string[];
    description_en: string;
    description_ur: string;
    highlights_en: string;
    highlights_ur: string;
    delivery_notes_en: string;
    delivery_notes_ur: string;
  }>({
    title_en: '',
    title_ur: '',
    author_en: 'Hakeem Muhammad Tahir Yaseen',
    author_ur: 'حکیم محمد طاہر یاسین',
    price: 500,
    sale_price: 300,
    category_slug: 'classical-pharmacopoeia',
    format: 'Physical Hardcover',
    image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    gallery_urls: [],
    description_en: '',
    description_ur: '',
    highlights_en: '',
    highlights_ur: '',
    delivery_notes_en: '',
    delivery_notes_ur: ''
  });

  const [blogForm, setBlogForm] = useState({
    title_en: '',
    title_ur: '',
    excerpt_en: '',
    excerpt_ur: '',
    content_en: '',
    content_ur: '',
    author: 'Hakeem Nadir Habib',
    category: 'Unani Herbal Medicine',
    image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80',
    gallery_urls: [] as string[]
  });

  const [videoForm, setVideoForm] = useState({
    title_en: '',
    title_ur: '',
    video_url: '',
    description_en: '',
    description_ur: '',
    category: 'Unani Video Lectures'
  });

  useEffect(() => {
    const session = localStorage.getItem('sulemani_admin_session');
    if (session !== 'authenticated') {
      router.push('/admin/login');
    } else {
      setAuthenticated(true);
      fetchAdminData();
    }
  }, [router]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };

  const askConfirmation = (title: string, message: string, onConfirm: () => void) => {
    setConfirmState({
      isOpen: true,
      title,
      message,
      onConfirm: () => {
        setConfirmState(prev => ({ ...prev, isOpen: false }));
        onConfirm();
      }
    });
  };

  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [editingLocation, setEditingLocation] = useState<any | null>(null);
  const [deliverySearchQuery, setDeliverySearchQuery] = useState('');
  const [locationForm, setLocationForm] = useState({
    city_name_en: '',
    city_name_ur: '',
    shipping_cost: 250,
    is_active: true,
    display_order: 50
  });

  const fetchDeliveryLocations = async () => {
    try {
      const res = await fetch('/api/admin/delivery-locations');
      const data = await res.json();
      if (data.success) {
        setDeliveryLocations(data.locations || []);
      }
    } catch (err) {
      console.error('Failed to fetch delivery locations', err);
    }
  };

  const handleSaveLocation = async () => {
    try {
      const res = await fetch('/api/admin/delivery-locations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: editingLocation ? 'update_location' : 'create_location',
          id: editingLocation?.id,
          location: locationForm
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast(editingLocation ? 'City shipping rate updated!' : 'New city delivery location added!');
        setShowDeliveryModal(false);
        fetchDeliveryLocations();
      } else {
        showToast(data.error || 'Failed to save city location', 'error');
      }
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteLocation = (id: string, cityName: string) => {
    askConfirmation('Delete Delivery Location', `Are you sure you want to delete ${cityName}?`, async () => {
      try {
        const res = await fetch('/api/admin/delivery-locations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'delete_location', id })
        });
        const data = await res.json();
        if (data.success) {
          showToast('City location deleted');
          fetchDeliveryLocations();
        }
      } catch (err: any) {
        showToast(err.message, 'error');
      }
    });
  };

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      fetchDeliveryLocations();
      const res = await fetch('/api/admin/data');
      const data = await res.json();

      if (data.success) {
        setOrders(data.orders || []);
        setProducts(data.products || []);
        setCategories(data.categories || []);
        setBooks(data.books || []);
        setBookOrders(data.bookOrders || []);
        setAppointments(data.appointments || []);
        setContacts(data.contacts || []);
        setBlogs(data.blogs || []);
        setVideos(data.videos || []);
        setAnalytics(data.analytics || []);

        const savedSettings = data.settings?.find((s: any) => s.key === 'company_invoice_details');
        if (savedSettings?.value) {
          setGeneralSettings(prev => ({ ...prev, ...savedSettings.value }));
        }
      }
    } catch (err) {
      console.error('Failed to fetch admin data via API', err);
    } finally {
      setLoading(false);
    }
  };

  // Remedies Orders Actions
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    await fetch('/api/admin/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_status', id: orderId, status: newStatus })
    });
    showToast('Order status updated');
    fetchAdminData();
  };

  const handleDeleteOrder = (orderId: string) => {
    askConfirmation('Delete Order', 'Are you sure you want to delete this order permanently?', async () => {
      await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: orderId })
      });
      showToast('Order deleted successfully');
      fetchAdminData();
    });
  };

  const handleSaveOrderEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;
    await fetch('/api/admin/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'edit_details',
        id: editingOrder.id,
        customer_name: editingOrder.customer_name,
        customer_phone: editingOrder.customer_phone,
        customer_email: editingOrder.customer_email,
        shipping_address: editingOrder.shipping_address
      })
    });
    setEditingOrder(null);
    showToast('Order details updated');
    fetchAdminData();
  };

  // Book Orders Actions
  const handleUpdateBookOrderStatus = async (orderId: string, newStatus: string) => {
    await fetch('/api/admin/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_book_order_status', id: orderId, status: newStatus })
    });
    showToast('Book order status updated');
    fetchAdminData();
  };

  const handleSaveBookOrderEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBookOrder) return;
    await fetch('/api/admin/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'edit_book_order',
        id: editingBookOrder.id,
        customer_name: editingBookOrder.customer_name,
        customer_phone: editingBookOrder.customer_phone,
        shipping_address: editingBookOrder.shipping_address
      })
    });
    setEditingBookOrder(null);
    showToast('Book order details updated');
    fetchAdminData();
  };

  const handleDeleteBookOrder = (orderId: string) => {
    askConfirmation('Delete Book Order', 'Delete this book purchase record permanently?', async () => {
      await fetch('/api/admin/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete_book_order', id: orderId })
      });
      showToast('Book order deleted');
      fetchAdminData();
    });
  };

  // Inquiries Actions
  const handleDeleteContact = (contactId: string) => {
    askConfirmation('Delete Inquiry', 'Are you sure you want to delete this customer inquiry?', async () => {
      await fetch('/api/admin/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete_contact', id: contactId })
      });
      showToast('Inquiry deleted from Supabase');
      fetchAdminData();
    });
  };

  // General Settings Action
  const handleSaveGeneralSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: 'company_invoice_details', value: generalSettings })
    });
    await refetchSettings();
    showToast('General Settings Saved! Storefront Updated in Real-Time.');
  };

  // Product Actions
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const action = editingProduct ? 'update' : 'create';
    const id = editingProduct ? editingProduct.id : undefined;

    await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, id, product: productForm })
    });

    setShowProductModal(false);
    setEditingProduct(null);
    showToast(editingProduct ? 'Product Updated!' : 'New Product Created!');
    fetchAdminData();
  };

  const handleDeleteProduct = (productId: string) => {
    askConfirmation('Delete Product', 'Are you sure you want to delete this product from the database?', async () => {
      await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: productId })
      });
      showToast('Product deleted from database');
      fetchAdminData();
    });
  };

  // Category Actions
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'create', category: categoryForm })
    });
    setShowCategoryModal(false);
    showToast('Product Category Added!');
    fetchAdminData();
  };

  const handleDeleteCategory = (catId: string) => {
    askConfirmation('Delete Category', 'Delete this category?', async () => {
      await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: catId })
      });
      showToast('Category deleted');
      fetchAdminData();
    });
  };

  // Book Actions
  const handleSaveBook = async (e: React.FormEvent) => {
    e.preventDefault();
    const action = editingBook ? 'update_book' : 'create_book';
    const id = editingBook ? editingBook.id : undefined;

    try {
      const res = await fetch('/api/admin/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, id, book: bookForm })
      });
      const data = await res.json();

      if (data.success) {
        setShowBookModal(false);
        setEditingBook(null);
        showToast(editingBook ? 'Book Details Updated!' : 'New Book Added to Catalogue!');
        fetchAdminData();
      } else {
        showToast(data.error || 'Failed to save book', 'error');
      }
    } catch (err: any) {
      showToast(err.message || 'Network error saving book', 'error');
    }
  };

  const handleDeleteBook = (bookId: string) => {
    askConfirmation('Delete Book', 'Are you sure you want to delete this book permanently?', async () => {
      await fetch('/api/admin/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete_book', id: bookId })
      });
      showToast('Book deleted');
      fetchAdminData();
    });
  };

  // Blog Actions
  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const action = editingBlog ? 'update' : 'create';
    const id = editingBlog ? editingBlog.id : undefined;

    await fetch('/api/admin/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, id, blog: blogForm })
    });

    setShowBlogModal(false);
    setEditingBlog(null);
    showToast(editingBlog ? 'Blog Article Updated!' : 'New Blog Article Created!');
    fetchAdminData();
  };

  const handleDeleteBlog = (blogId: string) => {
    askConfirmation('Delete Blog Article', 'Delete this blog article from the storefront?', async () => {
      await fetch('/api/admin/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: blogId })
      });
      showToast('Blog deleted');
      fetchAdminData();
    });
  };

  // Video Actions
  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const action = editingVideo ? 'update' : 'create';
    const id = editingVideo ? editingVideo.id : undefined;

    try {
      const res = await fetch('/api/admin/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, id, video: videoForm })
      });
      const data = await res.json();

      if (data.success) {
        setShowVideoModal(false);
        setEditingVideo(null);
        showToast(editingVideo ? 'Video Lecture Updated!' : 'New Video Lecture Added!');
        fetchAdminData();
      } else {
        showToast(data.error || 'Failed to save video lecture', 'error');
      }
    } catch (err: any) {
      showToast(err.message || 'Network error saving video', 'error');
    }
  };

  const handleDeleteVideo = (videoId: string) => {
    askConfirmation('Delete Video Lecture', 'Delete this video lecture from the storefront?', async () => {
      await fetch('/api/admin/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id: videoId })
      });
      showToast('Video lecture deleted');
      fetchAdminData();
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('sulemani_admin_session');
    router.push('/admin/login');
  };

  if (!authenticated) return null;

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.grand_total || 0), 0);

  return (
    <div dir="ltr" lang="en" className="bg-gray-100 min-h-screen font-sans flex flex-col notranslate" translate="no">
      
      {/* Top Header */}
      <header className="bg-[#244f17] text-white px-6 py-4 flex items-center justify-between shadow-lg border-b-2 border-[#e1ad24]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#e1ad24] text-emerald-950 flex items-center justify-center font-bold text-xl shadow">
            🌿
          </div>
          <div>
            <h1 className="font-serif font-extrabold text-xl text-amber-300">
              Yaseen Dawa Khana Dunyapur Admin Suite
            </h1>
            <p className="text-[10px] text-emerald-200">Management & Control Center</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold">
          <button
            onClick={() => setActiveTab('general')}
            className="flex items-center gap-1.5 bg-[#e1ad24] text-emerald-950 hover:bg-amber-400 px-3.5 py-2 rounded-xl transition-colors shadow cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span>General Settings</span>
          </button>
          <button
            onClick={fetchAdminData}
            className="flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-700 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Sync</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-rose-700 hover:bg-rose-800 px-3.5 py-2 rounded-xl text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap bg-white p-2 rounded-2xl border border-gray-200 shadow-sm gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'overview' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Dashboard Overview
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'orders' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Products Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'products' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Products Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'categories' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Product Categories ({categories.length})
          </button>
          <button
            onClick={() => setActiveTab('books')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'books' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Books Catalogue ({books.length})
          </button>
          <button
            onClick={() => setActiveTab('book_orders')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'book_orders' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Books Orders ({bookOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'appointments' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Clinic Appointments ({appointments.length})
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'inquiries' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Inquiries ({contacts.length})
          </button>
          <button
            onClick={() => setActiveTab('blogs')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'blogs' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Blogs Management ({blogs.length})
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'videos' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Videos Management ({videos.length})
          </button>
          <button
            onClick={() => setActiveTab('delivery_locations')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'delivery_locations' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            🚚 Delivery Locations ({deliveryLocations.length})
          </button>
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'general' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            General Settings
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl transition-colors cursor-pointer ${activeTab === 'analytics' ? 'bg-[#244f17] text-amber-300 shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Analytics
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-1">
                <span className="text-xs text-gray-500 font-bold">Total Sales Revenue</span>
                <div className="text-2xl font-serif font-bold text-[#244f17]">
                  Rs. {totalRevenue.toLocaleString()}
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-1">
                <span className="text-xs text-gray-500 font-bold">Total Orders</span>
                <div className="text-2xl font-serif font-bold text-gray-900">
                  {orders.length}
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-1">
                <span className="text-xs text-gray-500 font-bold">Total Active Medicines</span>
                <div className="text-2xl font-serif font-bold text-gray-900">
                  {products.length}
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-1">
                <span className="text-xs text-gray-500 font-bold">Clinic Appointments</span>
                <div className="text-2xl font-serif font-bold text-emerald-700">
                  {appointments.length}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-lg text-gray-900">Recent Customer Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-700 uppercase">
                    <tr>
                      <th className="p-3">Order #</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id}>
                        <td className="p-3 font-bold text-[#244f17]">{o.order_number}</td>
                        <td className="p-3 font-semibold">{o.customer_name}</td>
                        <td className="p-3">{o.customer_phone}</td>
                        <td className="p-3 font-bold">Rs. {Number(o.grand_total).toLocaleString()}</td>
                        <td className="p-3">
                          <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                            {o.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => setSelectedInvoiceOrder(o)}
                            className="bg-[#244f17] text-white px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer"
                          >
                            Invoice
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REMEDIES ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-serif font-bold text-lg text-gray-900">Manage Customer Orders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-700 uppercase">
                  <tr>
                    <th className="p-3">Order #</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="p-3 font-bold text-[#244f17]">{o.order_number}</td>
                      <td className="p-3 text-gray-500">{new Date(o.created_at || Date.now()).toLocaleDateString()}</td>
                      <td className="p-3 font-semibold">{o.customer_name}</td>
                      <td className="p-3">{o.customer_phone}</td>
                      <td className="p-3 font-bold">Rs. {Number(o.grand_total).toLocaleString()}</td>
                      <td className="p-3">
                        <select
                          value={o.status}
                          onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                          className="bg-gray-50 border border-gray-300 rounded p-1 text-[11px] font-bold"
                        >
                          <option value="pending">pending</option>
                          <option value="confirmed">confirmed</option>
                          <option value="shipped">shipped</option>
                          <option value="delivered">delivered</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                      </td>
                      <td className="p-3 flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedInvoiceOrder(o)}
                          className="bg-[#244f17] hover:bg-[#456f1c] text-amber-300 font-bold px-2.5 py-1 rounded text-[11px] cursor-pointer"
                        >
                          Generate Invoice
                        </button>
                        <button
                          onClick={() => setEditingOrder(o)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-[11px] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteOrder(o.id)}
                          className="bg-rose-600 hover:bg-rose-700 text-white px-2 py-1 rounded text-[11px] cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS CATALOG */}
        {activeTab === 'products' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-gray-900">Products Catalog Management</h3>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setProductForm({
                    sku: `IS-PRD-${Date.now().toString().slice(-4)}`,
                    name_en: '',
                    name_ur: '',
                    regular_price: 500,
                    sale_price: 300,
                    stock_quantity: 100,
                    category_slug: categories[0]?.slug_en || 'general-wellness',
                    image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
                    gallery_urls: [],
                    short_description_en: '',
                    short_description_ur: '',
                    benefits_en: '',
                    benefits_ur: '',
                    usage_en: '',
                    usage_ur: '',
                    enable_variants: false,
                    variants: [
                      { id: 'v1', title_en: 'Small (50g)', title_ur: 'چھوٹا (50 گرام)', regular_price: 350, sale_price: 300 },
                      { id: 'v2', title_en: 'Medium (100g)', title_ur: 'درمیانہ (100 گرام)', regular_price: 650, sale_price: 550 },
                      { id: 'v3', title_en: 'Large (250g)', title_ur: 'بڑا (250 گرام)', regular_price: 1400, sale_price: 1200 }
                    ]
                  });
                  setShowProductModal(true);
                }}
                className="bg-[#244f17] hover:bg-[#456f1c] text-amber-300 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>New Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {products.map((p) => (
                <div key={p.id} className="border border-gray-200 p-4 rounded-xl flex gap-3 items-center justify-between bg-white shadow-sm">
                  <img src={p.image_url} alt={p.name_en} className="w-16 h-16 object-cover rounded-lg shrink-0 border" />
                  <div className="flex-1 space-y-1 text-xs">
                    <h4 className="font-bold text-gray-900 line-clamp-1">{p.name_ur}</h4>
                    <span className="text-gray-500 block">{p.name_en}</span>
                    <span className="font-bold text-[#244f17] block">Rs. {p.sale_price || p.regular_price}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => {
                        setEditingProduct(p);
                        const hasVariants = Array.isArray(p.variants) && p.variants.length > 0;
                        setProductForm({
                          sku: p.sku,
                          name_en: p.name_en,
                          name_ur: p.name_ur,
                          regular_price: p.regular_price,
                          sale_price: p.sale_price || p.regular_price,
                          stock_quantity: p.stock_quantity,
                          category_slug: (p as any).category_slug || 'general-wellness',
                          image_url: p.image_url,
                          gallery_urls: p.gallery_urls || [],
                          short_description_en: p.short_description_en || '',
                          short_description_ur: p.short_description_ur || '',
                          benefits_en: (p as any).benefits_en || '',
                          benefits_ur: (p as any).benefits_ur || '',
                          usage_en: (p as any).usage_en || '',
                          usage_ur: (p as any).usage_ur || '',
                          enable_variants: hasVariants,
                          variants: hasVariants ? (p.variants as any) : [
                            { id: 'v1', title_en: 'Small (50g)', title_ur: 'چھوٹا (50 گرام)', regular_price: 350, sale_price: 300 },
                            { id: 'v2', title_en: 'Medium (100g)', title_ur: 'درمیانہ (100 گرام)', regular_price: 650, sale_price: 550 },
                            { id: 'v3', title_en: 'Large (250g)', title_ur: 'بڑا (250 گرام)', regular_price: 1400, sale_price: 1200 }
                          ]
                        });
                        setShowProductModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-800 p-1 cursor-pointer"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PRODUCT CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-gray-900">Product Categories Management</h3>
              <button
                onClick={() => setShowCategoryModal(true)}
                className="bg-[#244f17] hover:bg-[#456f1c] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Add Category</span>
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((c) => (
                <div key={c.id} className="border border-gray-200 p-3 rounded-xl flex items-center gap-3 bg-white">
                  <img src={c.image_url} alt={c.name_en} className="w-12 h-12 rounded-full object-cover shrink-0" />
                  <div className="flex-1 text-xs space-y-0.5">
                    <h4 className="font-bold text-gray-900">{c.name_ur}</h4>
                    <span className="text-gray-500 block text-[10px]">{c.name_en}</span>
                  </div>
                  <button onClick={() => handleDeleteCategory(c.id)} className="text-rose-600 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: BOOKS CATALOGUE */}
        {activeTab === 'books' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-gray-900">Books Catalogue</h3>
              <button
                onClick={() => {
                  setEditingBook(null);
                  setBookForm({
                    title_en: '',
                    title_ur: '',
                    author_en: 'Hakeem Muhammad Tahir Yaseen',
                    author_ur: 'حکیم محمد طاہر یاسین',
                    price: 500,
                    sale_price: 300,
                    category_slug: 'classical-pharmacopoeia',
                    format: 'Physical Hardcover',
                    image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
                    gallery_urls: [],
                    description_en: '',
                    description_ur: '',
                    highlights_en: '',
                    highlights_ur: '',
                    delivery_notes_en: '',
                    delivery_notes_ur: ''
                  });
                  setShowBookModal(true);
                }}
                className="bg-[#244f17] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Add Book</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {books.map((b) => (
                <div key={b.id} className="border p-4 rounded-xl flex gap-3 items-center justify-between bg-white">
                  <img src={b.image_url} alt={b.title_en} className="w-16 h-20 object-cover rounded" />
                  <div className="flex-1 text-xs space-y-1">
                    <h4 className="font-bold text-gray-900">{b.title_ur}</h4>
                    <p className="text-gray-500">Author: {b.author_ur}</p>
                    <span className="font-bold text-[#244f17]">Rs. {b.price}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setEditingBook(b);
                        setBookForm({
                          title_en: b.title_en,
                          title_ur: b.title_ur,
                          author_en: b.author_en,
                          author_ur: b.author_ur,
                          price: b.price,
                          sale_price: (b as any).sale_price || b.price,
                          category_slug: (b as any).category_slug || 'classical-pharmacopoeia',
                          format: b.format || 'Physical Hardcover',
                          image_url: b.image_url || '',
                          gallery_urls: (b as any).gallery_urls || [],
                          description_en: b.description_en || '',
                          description_ur: b.description_ur || '',
                          highlights_en: (b as any).highlights_en || '',
                          highlights_ur: (b as any).highlights_ur || '',
                          delivery_notes_en: (b as any).delivery_notes_en || '',
                          delivery_notes_ur: (b as any).delivery_notes_ur || ''
                        });
                        setShowBookModal(true);
                      }}
                      className="text-blue-600 cursor-pointer p-1"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDeleteBook(b.id)} className="text-rose-600 cursor-pointer p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: BOOKS ORDERS TABLE */}
        {activeTab === 'book_orders' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-serif font-bold text-lg text-gray-900">Books Customer Orders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-700 uppercase">
                  <tr>
                    <th className="p-3">Order #</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-4 text-center text-gray-500">No book orders recorded yet.</td>
                    </tr>
                  ) : (
                    bookOrders.map((bo) => (
                      <tr key={bo.id}>
                        <td className="p-3 font-bold text-[#244f17]">{bo.order_number}</td>
                        <td className="p-3 text-gray-500">{new Date(bo.created_at || Date.now()).toLocaleDateString()}</td>
                        <td className="p-3 font-semibold">{bo.customer_name}</td>
                        <td className="p-3">{bo.customer_phone}</td>
                        <td className="p-3 font-bold">Rs. {Number(bo.amount).toLocaleString()}</td>
                        <td className="p-3">
                          <select
                            value={bo.status || 'pending'}
                            onChange={(e) => handleUpdateBookOrderStatus(bo.id, e.target.value)}
                            className="bg-gray-50 border border-gray-300 rounded p-1 text-[11px] font-bold"
                          >
                            <option value="pending">pending</option>
                            <option value="confirmed">confirmed</option>
                            <option value="shipped">shipped</option>
                            <option value="delivered">delivered</option>
                            <option value="cancelled">cancelled</option>
                          </select>
                        </td>
                        <td className="p-3 flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedInvoiceOrder({
                              id: bo.id,
                              order_number: bo.order_number,
                              customer_name: bo.customer_name,
                              customer_phone: bo.customer_phone,
                              customer_email: bo.customer_email || 'customer@gmail.com',
                              shipping_address: bo.shipping_address,
                              subtotal: bo.amount,
                              tax_total: 0,
                              shipping_fee: 0,
                              grand_total: bo.amount,
                              status: bo.status || 'pending',
                              created_at: bo.created_at || new Date().toISOString()
                            } as unknown as Order)}
                            className="bg-[#244f17] hover:bg-[#456f1c] text-amber-300 font-bold px-2.5 py-1 rounded text-[11px] cursor-pointer"
                          >
                            Generate Invoice
                          </button>
                          <button
                            onClick={() => setEditingBookOrder(bo)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-[11px] cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteBookOrder(bo.id)}
                            className="bg-rose-600 hover:bg-rose-700 text-white px-2 py-1 rounded text-[11px] cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: CLINIC APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-gray-900">Patient Clinic Appointments</h3>
            <div className="space-y-3">
              {appointments.map((apt) => (
                <div key={apt.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-bold">
                      <span className="text-[#244f17]">{apt.appointment_number || 'YS-APT'} - {apt.patient_name}</span>
                      <span className="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded">{apt.mode}</span>
                    </div>
                    <p className="text-gray-600">Phone: {apt.phone} | Age: {apt.age || 35} | City: {apt.city || 'Dunyapur'}</p>
                    <p className="text-gray-800 font-medium">Concern: {apt.main_concern}</p>
                  </div>
                  <button
                    onClick={() => setSelectedAppointmentSlip(apt)}
                    className="bg-[#244f17] text-amber-300 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 shadow cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Token Slip</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: INQUIRIES WITH DELETE BUTTON */}
        {activeTab === 'inquiries' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-gray-900">Customer Inquiries</h3>
            <div className="space-y-3">
              {contacts.map((c) => (
                <div key={c.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-bold">
                      <span className="text-[#244f17]">{c.name}</span>
                      <span className="text-gray-500 font-mono">({c.phone || c.email})</span>
                      <span className="text-gray-400 text-[10px]">{new Date(c.created_at || Date.now()).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-700 font-medium">{c.message}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteContact(c.id)}
                    className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-xl font-bold text-xs cursor-pointer"
                  >
                    Delete Inquiry
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: BLOGS MANAGEMENT */}
        {activeTab === 'blogs' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-gray-900">Health Blogs Management</h3>
              <button
                onClick={() => {
                  setEditingBlog(null);
                  setBlogForm({
                    title_en: '',
                    title_ur: '',
                    excerpt_en: '',
                    excerpt_ur: '',
                    content_en: '',
                    content_ur: '',
                    author: 'Hakeem Nadir Habib',
                    category: 'Unani Herbal Medicine',
                    image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80',
                    gallery_urls: []
                  });
                  setShowBlogModal(true);
                }}
                className="bg-[#244f17] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Add Blog Article</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {blogs.map((b) => (
                <div key={b.id} className="border p-4 rounded-xl flex gap-3 items-center justify-between bg-white">
                  <img src={b.image_url} alt={b.title_en} className="w-20 h-20 object-cover rounded-lg border" />
                  <div className="flex-1 text-xs space-y-1">
                    <h4 className="font-bold text-gray-900">{b.title_ur}</h4>
                    <p className="text-gray-500 line-clamp-1">{b.title_en}</p>
                    <span className="text-emerald-700 font-bold block">Author: {b.author}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setEditingBlog(b);
                        setBlogForm({
                          title_en: b.title_en,
                          title_ur: b.title_ur,
                          excerpt_en: b.excerpt_en || '',
                          excerpt_ur: b.excerpt_ur || '',
                          content_en: b.content_en || '',
                          content_ur: b.content_ur || '',
                          author: b.author || 'Hakeem Nadir Habib',
                          category: b.category || 'Unani Herbal Medicine',
                          image_url: b.image_url || '',
                          gallery_urls: b.gallery_urls || []
                        });
                        setShowBlogModal(true);
                      }}
                      className="text-blue-600 cursor-pointer p-1"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDeleteBlog(b.id)} className="text-rose-600 cursor-pointer p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 10: VIDEOS MANAGEMENT */}
        {activeTab === 'videos' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-gray-900">Video Lectures Management</h3>
              <button
                onClick={() => {
                  setEditingVideo(null);
                  setVideoForm({
                    title_en: '',
                    title_ur: '',
                    video_url: '',
                    description_en: '',
                    description_ur: '',
                    category: 'Unani Video Lectures'
                  });
                  setShowVideoModal(true);
                }}
                className="bg-[#244f17] hover:bg-[#456f1c] text-amber-300 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Add Video Lecture</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {videos.length === 0 ? (
                <div className="col-span-2 p-8 text-center text-gray-500 bg-gray-50 rounded-2xl border border-dashed">
                  No video lectures added yet. Click "+ Add Video Lecture" to add your first YouTube video!
                </div>
              ) : (
                videos.map((v) => {
                  const embedUrl = v.video_url || (v.video_id ? `https://www.youtube.com/embed/${v.video_id}` : '');
                  return (
                    <div key={v.id} className="border p-4 rounded-2xl flex gap-4 items-center justify-between bg-white shadow-sm hover:shadow transition-all">
                      <div className="w-32 h-20 bg-black rounded-xl overflow-hidden relative shrink-0 shadow">
                        {embedUrl ? (
                          <iframe
                            src={embedUrl}
                            title={v.title_en || v.title_ur}
                            className="w-full h-full pointer-events-none border-0"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-amber-300 text-xs font-bold">No Video</div>
                        )}
                      </div>
                      <div className="flex-1 text-xs space-y-1">
                        <h4 className="font-bold text-gray-900 leading-snug">{v.title_ur}</h4>
                        <p className="text-gray-500 line-clamp-1">{v.title_en}</p>
                        <span className="text-emerald-700 font-mono text-[10px] block truncate max-w-xs">
                          {v.video_url || `ID: ${v.video_id}`}
                        </span>
                      </div>
                      <div className="flex flex-col gap-2 shrink-0">
                        <button
                          onClick={() => {
                            setEditingVideo(v);
                            setVideoForm({
                              title_en: v.title_en || '',
                              title_ur: v.title_ur || '',
                              video_url: v.video_url || (v.video_id ? `https://www.youtube.com/watch?v=${v.video_id}` : ''),
                              description_en: v.description_en || '',
                              description_ur: v.description_ur || '',
                              category: v.category || 'Unani Video Lectures'
                            });
                            setShowVideoModal(true);
                          }}
                          className="bg-blue-50 text-blue-600 hover:bg-blue-100 p-2 rounded-lg cursor-pointer transition-colors"
                          title="Edit Video"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteVideo(v.id)}
                          className="bg-rose-50 text-rose-600 hover:bg-rose-100 p-2 rounded-lg cursor-pointer transition-colors"
                          title="Delete Video"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 11: GENERAL SETTINGS */}
        {activeTab === 'general' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6 text-xs max-w-2xl">
            <h3 className="font-serif font-bold text-lg text-gray-900 border-b pb-2">Website General Settings & Helpline Numbers</h3>
            <form onSubmit={handleSaveGeneralSettings} className="space-y-4">
              <div>
                <label className="font-bold text-gray-800 block mb-1">WhatsApp Helpline Number (واٹس ایپ نمبر)</label>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  <input
                    type="text"
                    required
                    value={generalSettings.whatsapp_number}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, whatsapp_number: e.target.value })}
                    placeholder="923447014392"
                    className="w-full p-3 border rounded-xl font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-800 block mb-1">Calling Phone Number (کالنگ نمبر)</label>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-emerald-800" />
                  <input
                    type="text"
                    required
                    value={generalSettings.company_phone}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, company_phone: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full p-3 border rounded-xl font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-800 block mb-1">Dawakhana Physical Address (عنوان / پتہ)</label>
                <input
                  type="text"
                  required
                  value={generalSettings.company_address}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, company_address: e.target.value })}
                  className="w-full p-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-gray-800 block mb-1">Invoice Receipt Footer Note</label>
                <textarea
                  rows={2}
                  value={generalSettings.invoice_footer_notes}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, invoice_footer_notes: e.target.value })}
                  className="w-full p-3 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="bg-[#244f17] text-white px-6 py-3 rounded-xl font-bold shadow text-xs cursor-pointer"
              >
                Save General Settings
              </button>
            </form>
          </div>
        )}

        {/* TAB: DELIVERY LOCATIONS */}
        {activeTab === 'delivery_locations' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
              <div>
                <h3 className="font-serif font-bold text-lg text-gray-900 flex items-center gap-2">
                  <span>🚚 Pakistan Delivery Locations & Shipping Rates</span>
                  <span className="bg-[#244f17] text-amber-300 px-2.5 py-0.5 rounded-full text-xs font-sans">
                    {deliveryLocations.length} Cities
                  </span>
                </h3>
                <p className="text-xs text-gray-500 pt-1">
                  Manage city-wise shipping charges across Pakistan. Shipping charges dynamically update at Checkout based on the customer's selected city.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingLocation(null);
                  setLocationForm({
                    city_name_en: '',
                    city_name_ur: '',
                    shipping_cost: 250,
                    is_active: true,
                    display_order: deliveryLocations.length + 1
                  });
                  setShowDeliveryModal(true);
                }}
                className="bg-[#244f17] hover:bg-[#346d22] text-amber-300 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add City Location</span>
              </button>
            </div>

            {/* Search Filter */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-3">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search Pakistan city name (English or Urdu)..."
                value={deliverySearchQuery}
                onChange={(e) => setDeliverySearchQuery(e.target.value)}
                className="w-full text-xs outline-none bg-transparent"
              />
              {deliverySearchQuery && (
                <button
                  onClick={() => setDeliverySearchQuery('')}
                  className="text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Delivery Locations Table */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden text-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold uppercase text-[10px]">
                      <th className="py-3 px-4">City Name (English)</th>
                      <th className="py-3 px-4 text-right">شہر (Urdu)</th>
                      <th className="py-3 px-4">Shipping Fee</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {deliveryLocations
                      .filter((loc) => {
                        if (!deliverySearchQuery) return true;
                        const q = deliverySearchQuery.toLowerCase();
                        return (
                          loc.city_name_en?.toLowerCase().includes(q) ||
                          loc.city_name_ur?.includes(q)
                        );
                      })
                      .map((loc) => (
                        <tr key={loc.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="py-3 px-4 font-bold text-gray-900">{loc.city_name_en}</td>
                          <td className="py-3 px-4 text-right font-bold text-[#244f17]">{loc.city_name_ur}</td>
                          <td className="py-3 px-4 font-extrabold font-serif text-[#244f17]">
                            Rs. {Number(loc.shipping_cost).toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                                loc.is_active !== false
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {loc.is_active !== false ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  setEditingLocation(loc);
                                  setLocationForm({
                                    city_name_en: loc.city_name_en,
                                    city_name_ur: loc.city_name_ur,
                                    shipping_cost: Number(loc.shipping_cost),
                                    is_active: loc.is_active !== false,
                                    display_order: loc.display_order || 50
                                  });
                                  setShowDeliveryModal(true);
                                }}
                                className="p-1.5 rounded-lg bg-emerald-50 text-[#244f17] hover:bg-emerald-100 cursor-pointer"
                                title="Edit Shipping Rate"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteLocation(loc.id, loc.city_name_en)}
                                className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                                title="Delete City Location"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 12: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-xs">
            <h3 className="font-serif font-bold text-lg text-gray-900">Traffic & User Analytics</h3>
            <p className="text-gray-600">Total Recorded Events: {analytics.length}</p>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {analytics.map((a, i) => (
                <div key={i} className="p-2 border-b flex justify-between">
                  <span className="font-semibold text-[#244f17]">{a.event_type}</span>
                  <span className="text-gray-500">{new Date(a.created_at || Date.now()).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          companyDetails={generalSettings}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}

      {/* Patient Slip Modal */}
      {selectedAppointmentSlip && (
        <AppointmentSlipModal
          appointment={selectedAppointmentSlip}
          companyDetails={generalSettings}
          onClose={() => setSelectedAppointmentSlip(null)}
        />
      )}

      {/* Product Upload / Edit Modal */}
      {showProductModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 max-w-xl w-full space-y-4 font-sans text-xs max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-serif font-bold text-lg text-gray-900">{editingProduct ? 'Edit Herbal Product' : 'Add New Herbal Remedy Product'}</h3>
              <button onClick={() => setShowProductModal(false)} className="text-gray-400 hover:text-gray-600 font-bold p-1">✕</button>
            </div>
            
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="font-bold text-gray-700 block mb-1 text-xs">Select Product Category (شعبہ) *</label>
                <select
                  value={productForm.category_slug}
                  onChange={(e) => setProductForm({ ...productForm, category_slug: e.target.value })}
                  className="w-full p-3 border rounded-xl font-bold text-xs bg-gray-50 focus:outline-none focus:border-[#244f17]"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.slug_en}>
                      {cat.name_en} ({cat.name_ur})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Product SKU Code *</label>
                  <input
                    type="text"
                    required
                    value={productForm.sku}
                    onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                    placeholder="e.g. IS-PRD-1024"
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock_quantity}
                    onChange={(e) => setProductForm({ ...productForm, stock_quantity: Number(e.target.value) })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Product Name (English) *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name_en}
                    onChange={(e) => setProductForm({ ...productForm, name_en: e.target.value })}
                    placeholder="e.g. Sharbat Sadar 250ml"
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">پروڈکٹ کا نام (Urdu) *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name_ur}
                    onChange={(e) => setProductForm({ ...productForm, name_ur: e.target.value })}
                    placeholder="مثال: شربت صدر"
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Regular Price (Rs.) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.regular_price}
                    onChange={(e) => setProductForm({ ...productForm, regular_price: Number(e.target.value) })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Sale Discount Price (Rs.)</label>
                  <input
                    type="number"
                    value={productForm.sale_price}
                    onChange={(e) => setProductForm({ ...productForm, sale_price: Number(e.target.value) })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold text-emerald-800 focus:border-[#244f17]"
                  />
                </div>
              </div>

              {/* PRODUCT VARIANTS BUILDER (S / M / L Packs & Weight Options) */}
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-emerald-950 flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.enable_variants}
                      onChange={(e) => setProductForm({ ...productForm, enable_variants: e.target.checked })}
                      className="w-4 h-4 rounded text-[#244f17]"
                    />
                    <span>Enable Size & Weight Variants (Small / Medium / Large Sizes)</span>
                  </label>
                  {productForm.enable_variants && (
                    <button
                      type="button"
                      onClick={() => setProductForm(prev => ({
                        ...prev,
                        variants: [
                          ...prev.variants,
                          { id: `v_${Date.now()}`, title_en: 'Extra Pack (500g)', title_ur: 'بڑا پیک (500 گرام)', regular_price: 1500, sale_price: 1300 }
                        ]
                      }))}
                      className="bg-[#244f17] text-white px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer"
                    >
                      + Add Size Variant
                    </button>
                  )}
                </div>

                {productForm.enable_variants && (
                  <div className="space-y-2 pt-2 divide-y divide-emerald-200/60">
                    {productForm.variants.map((v, idx) => (
                      <div key={v.id || idx} className="pt-2 grid grid-cols-12 gap-2 items-center">
                        <div className="col-span-4">
                          <span className="text-[10px] text-gray-500 font-bold block">Size Name (EN)</span>
                          <input
                            type="text"
                            value={v.title_en}
                            onChange={(e) => {
                              const updated = [...productForm.variants];
                              updated[idx].title_en = e.target.value;
                              setProductForm({ ...productForm, variants: updated });
                            }}
                            className="w-full p-1.5 border rounded text-xs"
                          />
                        </div>
                        <div className="col-span-3">
                          <span className="text-[10px] text-gray-500 font-bold block">نام (UR)</span>
                          <input
                            type="text"
                            value={v.title_ur}
                            onChange={(e) => {
                              const updated = [...productForm.variants];
                              updated[idx].title_ur = e.target.value;
                              setProductForm({ ...productForm, variants: updated });
                            }}
                            className="w-full p-1.5 border rounded text-xs text-right"
                          />
                        </div>
                        <div className="col-span-2">
                          <span className="text-[10px] text-gray-500 font-bold block">Regular Price</span>
                          <input
                            type="number"
                            value={v.regular_price}
                            onChange={(e) => {
                              const updated = [...productForm.variants];
                              updated[idx].regular_price = Number(e.target.value);
                              setProductForm({ ...productForm, variants: updated });
                            }}
                            className="w-full p-1.5 border rounded text-xs font-bold"
                          />
                        </div>
                        <div className="col-span-2">
                          <span className="text-[10px] text-gray-500 font-bold block">Sale Price</span>
                          <input
                            type="number"
                            value={v.sale_price}
                            onChange={(e) => {
                              const updated = [...productForm.variants];
                              updated[idx].sale_price = Number(e.target.value);
                              setProductForm({ ...productForm, variants: updated });
                            }}
                            className="w-full p-1.5 border rounded text-xs font-bold text-emerald-800"
                          />
                        </div>
                        <div className="col-span-1 text-center pt-3">
                          <button
                            type="button"
                            onClick={() => {
                              const updated = productForm.variants.filter((_, i) => i !== idx);
                              setProductForm({ ...productForm, variants: updated });
                            }}
                            className="text-rose-600 font-bold text-xs hover:text-rose-800"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1 text-xs">Short Description (English)</label>
                <textarea
                  rows={2}
                  value={productForm.short_description_en}
                  onChange={(e) => setProductForm({ ...productForm, short_description_en: e.target.value })}
                  placeholder="Pure Unani herbal medicine crafted with authentic traditional procedures."
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1 text-xs">مختصر تفصیل (Urdu)</label>
                <textarea
                  rows={2}
                  value={productForm.short_description_ur}
                  onChange={(e) => setProductForm({ ...productForm, short_description_ur: e.target.value })}
                  placeholder="خالص یونانی جڑی بوٹیوں سے تیار کردہ نایاب دوا..."
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                />
              </div>

              {/* TAB 2: HEALTH BENEFITS */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Health Benefits (English)</label>
                  <textarea
                    rows={2}
                    value={productForm.benefits_en}
                    onChange={(e) => setProductForm({ ...productForm, benefits_en: e.target.value })}
                    placeholder="e.g. Strengthens heart and respiratory system."
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">فوائد (Urdu)</label>
                  <textarea
                    rows={2}
                    value={productForm.benefits_ur}
                    onChange={(e) => setProductForm({ ...productForm, benefits_ur: e.target.value })}
                    placeholder="مثال: دل و دماغ اور عضلات کو مقوی بناتا ہے..."
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                  />
                </div>
              </div>

              {/* TAB 3: USAGE INSTRUCTIONS */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Usage Instructions (English)</label>
                  <textarea
                    rows={2}
                    value={productForm.usage_en}
                    onChange={(e) => setProductForm({ ...productForm, usage_en: e.target.value })}
                    placeholder="e.g. 1 teaspoon twice daily after meals with milk."
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">طریقہ استعمال (Urdu)</label>
                  <textarea
                    rows={2}
                    value={productForm.usage_ur}
                    onChange={(e) => setProductForm({ ...productForm, usage_ur: e.target.value })}
                    placeholder="مثال: ایک چمچ صبح و شام ہمراہ نیم گرم دودھ..."
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                  />
                </div>
              </div>

              <ImageUploader
                label="Main Product Cover Image"
                value={productForm.image_url}
                onChange={(url) => setProductForm({ ...productForm, image_url: url })}
              />

              <MultiImageUploader
                label="Gallery Additional Images"
                values={productForm.gallery_urls}
                onChange={(urls) => setProductForm({ ...productForm, gallery_urls: urls })}
              />

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowProductModal(false)} className="flex-1 bg-gray-200 hover:bg-gray-300 py-3 rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 bg-[#244f17] hover:bg-[#456f1c] text-white py-3 rounded-xl font-bold cursor-pointer">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-3 font-sans text-xs">
            <h3 className="font-serif font-bold text-base text-gray-900">Add Product Category</h3>
            <form onSubmit={handleSaveCategory} className="space-y-3">
              <input
                type="text"
                placeholder="Category Name (English)"
                required
                value={categoryForm.name_en}
                onChange={(e) => setCategoryForm({ ...categoryForm, name_en: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <input
                type="text"
                placeholder="نام (Urdu)"
                required
                value={categoryForm.name_ur}
                onChange={(e) => setCategoryForm({ ...categoryForm, name_ur: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <ImageUploader
                label="Category Cover Image"
                value={categoryForm.image_url}
                onChange={(url) => setCategoryForm({ ...categoryForm, image_url: url })}
              />
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowCategoryModal(false)} className="flex-1 bg-gray-200 py-2 rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 bg-[#244f17] text-white py-2 rounded-xl font-bold cursor-pointer">Save Category</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Book Upload / Edit Modal */}
      {showBookModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 font-sans text-xs max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-serif font-bold text-lg text-gray-900">{editingBook ? 'Edit Unani Literature Book' : 'Add Unani Literature Book'}</h3>
              <button onClick={() => setShowBookModal(false)} className="text-gray-400 hover:text-gray-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleSaveBook} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Book Title (English) *</label>
                  <input
                    type="text"
                    required
                    value={bookForm.title_en}
                    onChange={(e) => setBookForm({ ...bookForm, title_en: e.target.value })}
                    placeholder="e.g. Rehbar Nojawan"
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">کتاب کا نام (Urdu) *</label>
                  <input
                    type="text"
                    required
                    value={bookForm.title_ur}
                    onChange={(e) => setBookForm({ ...bookForm, title_ur: e.target.value })}
                    placeholder="مثال: رہبر نوجوان"
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Author Name (English) *</label>
                  <input
                    type="text"
                    required
                    value={bookForm.author_en}
                    onChange={(e) => setBookForm({ ...bookForm, author_en: e.target.value })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-medium focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">مصنف کا نام (Urdu) *</label>
                  <input
                    type="text"
                    required
                    value={bookForm.author_ur}
                    onChange={(e) => setBookForm({ ...bookForm, author_ur: e.target.value })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Regular Price (Rs.) *</label>
                  <input
                    type="number"
                    required
                    value={bookForm.price}
                    onChange={(e) => setBookForm({ ...bookForm, price: Number(e.target.value) })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Sale Price (Rs.)</label>
                  <input
                    type="number"
                    value={bookForm.sale_price}
                    onChange={(e) => setBookForm({ ...bookForm, sale_price: Number(e.target.value) })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold text-emerald-800 focus:border-[#244f17]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1 text-xs">Format Type *</label>
                  <select
                    value={bookForm.format}
                    onChange={(e) => setBookForm({ ...bookForm, format: e.target.value })}
                    className="w-full p-2.5 border border-gray-300 rounded-xl font-bold text-xs bg-gray-50 focus:border-[#244f17]"
                  >
                    <option value="Physical Hardcover">Physical Hardcover</option>
                    <option value="Paperback Softcover">Paperback Softcover</option>
                    <option value="E-Book / PDF">E-Book / PDF</option>
                  </select>
                </div>
              </div>

              {/* BOOK TAB 1: DESCRIPTION & SUMMARY */}
              <div>
                <label className="font-bold text-gray-700 block mb-1 text-xs">Description & Summary (Urdu) *</label>
                <textarea
                  rows={2}
                  required
                  value={bookForm.description_ur}
                  onChange={(e) => setBookForm({ ...bookForm, description_ur: e.target.value })}
                  placeholder="طب یونانی اور مجربات سلیمانی کا جامع 2-جلدی انسائیکلوپیڈیا..."
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                />
              </div>

              {/* BOOK TAB 2: KEY LITERATURE HIGHLIGHTS */}
              <div>
                <label className="font-bold text-gray-700 block mb-1 text-xs">Key Literature Highlights (Urdu / English)</label>
                <textarea
                  rows={2}
                  value={bookForm.highlights_ur}
                  onChange={(e) => setBookForm({ ...bookForm, highlights_ur: e.target.value })}
                  placeholder="مثال: 40 سالہ طبی تجربات پر مبنی نایاب سلیمانی نسخہ جات اور تشخیص..."
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                />
              </div>

              {/* BOOK TAB 3: DELIVERY & HARDCOPY NOTES */}
              <div>
                <label className="font-bold text-gray-700 block mb-1 text-xs">Delivery & Hardcopy Notes (Urdu / English)</label>
                <textarea
                  rows={2}
                  value={bookForm.delivery_notes_ur}
                  onChange={(e) => setBookForm({ ...bookForm, delivery_notes_ur: e.target.value })}
                  placeholder="مثال: پاکستان بھر میں 100% اصل مجلد پرنٹ ہارڈ کاپی کی محفوظ ڈلیوری..."
                  className="w-full p-2.5 border border-gray-300 rounded-xl font-bold focus:border-[#244f17] text-right"
                />
              </div>

              <ImageUploader
                label="Book Cover Front Image"
                value={bookForm.image_url}
                onChange={(url) => setBookForm({ ...bookForm, image_url: url })}
              />

              <MultiImageUploader
                label="Book Gallery Additional Images"
                values={bookForm.gallery_urls}
                onChange={(urls) => setBookForm({ ...bookForm, gallery_urls: urls })}
              />

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowBookModal(false)} className="flex-1 bg-gray-200 hover:bg-gray-300 py-3 rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 bg-[#244f17] hover:bg-[#456f1c] text-white py-3 rounded-xl font-bold cursor-pointer">Save Book</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Blog Article Modal */}
      {showBlogModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-3 font-sans text-xs max-h-[90vh] overflow-y-auto">
            <h3 className="font-serif font-bold text-base text-gray-900">{editingBlog ? 'Edit Blog Article' : 'Add Blog Article'}</h3>
            <form onSubmit={handleSaveBlog} className="space-y-3">
              <input
                type="text"
                placeholder="Blog Title (English)"
                required
                value={blogForm.title_en}
                onChange={(e) => setBlogForm({ ...blogForm, title_en: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <input
                type="text"
                placeholder="عنوان (Urdu)"
                required
                value={blogForm.title_ur}
                onChange={(e) => setBlogForm({ ...blogForm, title_ur: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <textarea
                rows={2}
                placeholder="Short Excerpt (Urdu / English)"
                value={blogForm.excerpt_ur}
                onChange={(e) => setBlogForm({ ...blogForm, excerpt_ur: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <textarea
                rows={4}
                placeholder="Full Article Content (Urdu / English)"
                value={blogForm.content_ur}
                onChange={(e) => setBlogForm({ ...blogForm, content_ur: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <ImageUploader
                label="Main Article Image"
                value={blogForm.image_url}
                onChange={(url) => setBlogForm({ ...blogForm, image_url: url })}
              />
              <MultiImageUploader
                label="Gallery Article Images"
                values={blogForm.gallery_urls}
                onChange={(urls) => setBlogForm({ ...blogForm, gallery_urls: urls })}
              />
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowBlogModal(false)} className="flex-1 bg-gray-200 py-2 rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 bg-[#244f17] text-white py-2 rounded-xl font-bold cursor-pointer">Save Blog Article</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Video Lecture Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-3 font-sans text-xs">
            <h3 className="font-serif font-bold text-base text-gray-900">{editingVideo ? 'Edit Video Lecture' : 'Add Video Lecture'}</h3>
            <form onSubmit={handleSaveVideo} className="space-y-3">
              <div>
                <label className="font-bold text-gray-800 block mb-1">YouTube Video Link (یوٹیوب ویڈیو کا لنک / URL) *</label>
                <input
                  type="text"
                  placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                  required
                  value={videoForm.video_url}
                  onChange={(e) => setVideoForm({ ...videoForm, video_url: e.target.value })}
                  className="w-full p-2.5 border rounded-xl font-mono text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-gray-800 block mb-1">Video Title (Urdu) *</label>
                <input
                  type="text"
                  placeholder="مثال: بیری کے شہد کے طبی فوائد"
                  required
                  value={videoForm.title_ur}
                  onChange={(e) => setVideoForm({ ...videoForm, title_ur: e.target.value })}
                  className="w-full p-2.5 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-gray-800 block mb-1">Video Title (English)</label>
                <input
                  type="text"
                  placeholder="e.g. Benefits of Pure Sidr Honey"
                  value={videoForm.title_en}
                  onChange={(e) => setVideoForm({ ...videoForm, title_en: e.target.value })}
                  className="w-full p-2.5 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-gray-800 block mb-1">Description (تفصیلات)</label>
                <textarea
                  rows={2}
                  placeholder="ویڈیو کی مختصر تفصیل..."
                  value={videoForm.description_ur}
                  onChange={(e) => setVideoForm({ ...videoForm, description_ur: e.target.value })}
                  className="w-full p-2.5 border rounded-xl"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowVideoModal(false)} className="flex-1 bg-gray-200 py-2 rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 bg-[#244f17] text-white py-2 rounded-xl font-bold cursor-pointer">Save Video Lecture</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Order Modal */}
      {editingOrder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-3 font-sans text-xs">
            <h3 className="font-serif font-bold text-base text-gray-900">Edit Customer Order</h3>
            <form onSubmit={handleSaveOrderEdit} className="space-y-3">
              <input
                type="text"
                value={editingOrder.customer_name}
                onChange={(e) => setEditingOrder({ ...editingOrder, customer_name: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <input
                type="tel"
                value={editingOrder.customer_phone}
                onChange={(e) => setEditingOrder({ ...editingOrder, customer_phone: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <input
                type="email"
                value={editingOrder.customer_email}
                onChange={(e) => setEditingOrder({ ...editingOrder, customer_email: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setEditingOrder(null)} className="flex-1 bg-gray-200 py-2 rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 bg-[#244f17] text-white py-2 rounded-xl font-bold cursor-pointer">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Book Order Modal */}
      {editingBookOrder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-3 font-sans text-xs">
            <h3 className="font-serif font-bold text-base text-gray-900">Edit Book Order</h3>
            <form onSubmit={handleSaveBookOrderEdit} className="space-y-3">
              <input
                type="text"
                value={editingBookOrder.customer_name}
                onChange={(e) => setEditingBookOrder({ ...editingBookOrder, customer_name: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <input
                type="tel"
                value={editingBookOrder.customer_phone}
                onChange={(e) => setEditingBookOrder({ ...editingBookOrder, customer_phone: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <textarea
                rows={2}
                value={editingBookOrder.shipping_address}
                onChange={(e) => setEditingBookOrder({ ...editingBookOrder, shipping_address: e.target.value })}
                className="w-full p-2.5 border rounded-xl"
              />
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setEditingBookOrder(null)} className="flex-1 bg-gray-200 py-2 rounded-xl font-bold cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 bg-[#244f17] text-white py-2 rounded-xl font-bold cursor-pointer">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delivery Location Add / Edit Modal */}
      {showDeliveryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 font-sans text-xs shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h3 className="font-serif font-bold text-base text-gray-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#244f17]" />
                <span>{editingLocation ? 'Edit Delivery Location & Rate' : 'Add New Pakistan City Location'}</span>
              </h3>
              <button onClick={() => setShowDeliveryModal(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveLocation();
              }}
              className="space-y-3"
            >
              <div>
                <label className="font-bold text-gray-700 block mb-1">City Name in English *</label>
                <input
                  type="text"
                  placeholder="e.g. Lahore, Gujrat, Sahiwal..."
                  required
                  value={locationForm.city_name_en}
                  onChange={(e) => setLocationForm({ ...locationForm, city_name_en: e.target.value })}
                  className="w-full p-2.5 border rounded-xl font-medium outline-none focus:border-[#244f17]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">شہر کا نام (Urdu) *</label>
                <input
                  type="text"
                  placeholder="مثال: لاہور، گجرات، ساہیوال..."
                  required
                  value={locationForm.city_name_ur}
                  onChange={(e) => setLocationForm({ ...locationForm, city_name_ur: e.target.value })}
                  className="w-full p-2.5 border rounded-xl font-medium text-right outline-none focus:border-[#244f17]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Shipping Fee (PKR) *</label>
                <input
                  type="number"
                  placeholder="250"
                  required
                  min={0}
                  value={locationForm.shipping_cost}
                  onChange={(e) => setLocationForm({ ...locationForm, shipping_cost: Number(e.target.value) })}
                  className="w-full p-2.5 border rounded-xl font-serif font-bold text-[#244f17] outline-none focus:border-[#244f17]"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="loc_is_active"
                  checked={locationForm.is_active}
                  onChange={(e) => setLocationForm({ ...locationForm, is_active: e.target.checked })}
                  className="w-4 h-4 accent-[#244f17] rounded cursor-pointer"
                />
                <label htmlFor="loc_is_active" className="font-bold text-gray-800 cursor-pointer">
                  Active (Show in Checkout Dropdown)
                </label>
              </div>

              <div className="flex gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowDeliveryModal(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#244f17] hover:bg-[#346d22] text-amber-300 py-2.5 rounded-xl font-bold transition-colors shadow cursor-pointer"
                >
                  {editingLocation ? 'Update Rate' : 'Add City Location'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        onConfirm={confirmState.onConfirm}
        onCancel={() => setConfirmState(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Custom Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}
