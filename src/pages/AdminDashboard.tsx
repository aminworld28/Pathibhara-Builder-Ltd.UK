import React, { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { motion } from "motion/react";
import { 
  Users, 
  FileText, 
  TrendingUp, 
  HardHat, 
  LogOut, 
  LayoutDashboard,
  Settings,
  Bell,
  Search,
  Plus,
  Trash2,
  ExternalLink,
  Upload,
  Image as ImageIcon,
  X
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface Stats {
  activeProjects: number;
  pendingQuotes: number;
  totalRevenue: string;
  staffOnSite: number;
}

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<"dashboard" | "services" | "gallery" | "offers" | "reviews" | "leads">("dashboard");
  
  // Local UI States
  const [isCreatingOffer, setIsCreatingOffer] = useState(false);
  const [editingOfferId, setEditingOfferId] = useState<string | null>(null);
  const [isCreatingService, setIsCreatingService] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [isCreatingGallery, setIsCreatingGallery] = useState(false);
  
  // File upload states
  const [serviceImageFile, setServiceImageFile] = useState<File | null>(null);
  const [serviceImagePreview, setServiceImagePreview] = useState<string>("");
  const [galleryBeforeFile, setGalleryBeforeFile] = useState<File | null>(null);
  const [galleryAfterFile, setGalleryAfterFile] = useState<File | null>(null);
  const [galleryBeforePreview, setGalleryBeforePreview] = useState<string>("");
  const [galleryAfterPreview, setGalleryAfterPreview] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  
  const [newOffer, setNewOffer] = useState({ title: "", discount: "", description: "" });
  const [editOfferData, setEditOfferData] = useState({ title: "", discount: "", description: "" });
  
  const [newService, setNewService] = useState({ 
    title: "", 
    desc: "", 
    tagline: "", 
    image: "", 
    iconName: "HardHat" 
  });
  
  const [newGallery, setNewGallery] = useState({
    title: "",
    category: "Roofing" as const,
    beforeImage: "",
    afterImage: ""
  });
  const [editServiceData, setEditServiceData] = useState({ 
    title: "", 
    desc: "", 
    tagline: "", 
    image: "", 
    iconName: "HardHat" 
  });

  // Queries
  const statsQuery = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const res = await fetch("/api/admin/dashboard-stats", { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error("Failed to fetch stats");
      return (await res.json()).stats as Stats;
    },
    enabled: !!token && activeTab === "dashboard",
  });

  const servicesQuery = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const res = await fetch("/api/services");
      if (!res.ok) throw new Error("Failed to fetch services");
      return await res.json();
    },
  });

  const offersQuery = useQuery({
    queryKey: ["offers"],
    queryFn: async () => {
      const res = await fetch("/api/offers");
      if (!res.ok) throw new Error("Failed to fetch offers");
      return await res.json();
    },
  });

  const galleryQuery = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const res = await fetch("/api/gallery");
      if (!res.ok) throw new Error("Failed to fetch gallery");
      return await res.json();
    },
  });

  const leadsQuery = useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      const res = await fetch("/api/leads", { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error("Failed to fetch leads");
      return await res.json();
    },
    enabled: !!token && activeTab === "leads",
  });

  // Mutations
  const createServiceMutation = useMutation({
    mutationFn: async (service: any) => {
      const res = await fetch("/api/services", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(service)
      });
      if (!res.ok) throw new Error("Failed to create service");
      return res.json();
    },
    onMutate: async (newServiceData) => {
      await queryClient.cancelQueries({ queryKey: ["services"] });
      const previousServices = queryClient.getQueryData(["services"]);
      queryClient.setQueryData(["services"], (old: any) => [...(old || []), { ...newServiceData, _id: "temp-id-" + Date.now() }]);
      return { previousServices };
    },
    onError: (err, newService, context: any) => {
      queryClient.setQueryData(["services"], context.previousServices);
      alert("Error: " + err.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });

  const updateServiceMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: any }) => {
      const res = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Failed to update service");
      return res.json();
    },
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ["services"] });
      const previousServices = queryClient.getQueryData(["services"]);
      queryClient.setQueryData(["services"], (old: any) => 
        (old || []).map((s: any) => s._id === id ? { ...s, ...data } : s)
      );
      return { previousServices };
    },
    onError: (err, variables, context: any) => {
      queryClient.setQueryData(["services"], context.previousServices);
      alert("Error: " + err.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });

  const deleteServiceMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/services/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Failed to delete service");
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["services"] });
      const previousServices = queryClient.getQueryData(["services"]);
      queryClient.setQueryData(["services"], (old: any) => (old || []).filter((s: any) => s._id !== id));
      return { previousServices };
    },
    onError: (err, id, context: any) => {
      queryClient.setQueryData(["services"], context.previousServices);
      alert("Error: " + err.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });

  const createOfferMutation = useMutation({
    mutationFn: async (offer: any) => {
      const res = await fetch("/api/offers", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(offer)
      });
      if (!res.ok) throw new Error("Failed to create offer");
      return res.json();
    },
    onMutate: async (newOfferData) => {
      await queryClient.cancelQueries({ queryKey: ["offers"] });
      const previousOffers = queryClient.getQueryData(["offers"]);
      queryClient.setQueryData(["offers"], (old: any) => [...(old || []), { ...newOfferData, _id: "temp-id-" + Date.now() }]);
      return { previousOffers };
    },
    onError: (err, newOffer, context: any) => {
      queryClient.setQueryData(["offers"], context.previousOffers);
      alert("Error: " + err.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["offers"] });
    },
  });

  const updateOfferMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: any }) => {
      const res = await fetch(`/api/offers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Failed to update offer");
      return res.json();
    },
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ["offers"] });
      const previousOffers = queryClient.getQueryData(["offers"]);
      queryClient.setQueryData(["offers"], (old: any) => 
        (old || []).map((o: any) => o._id === id ? { ...o, ...data } : o)
      );
      return { previousOffers };
    },
    onError: (err, variables, context: any) => {
      queryClient.setQueryData(["offers"], context.previousOffers);
      alert("Error: " + err.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["offers"] });
    },
  });

  const deleteOfferMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/offers/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Failed to delete offer");
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["offers"] });
      const previousOffers = queryClient.getQueryData(["offers"]);
      queryClient.setQueryData(["offers"], (old: any) => (old || []).filter((o: any) => o._id !== id));
      return { previousOffers };
    },
    onError: (err, id, context: any) => {
      queryClient.setQueryData(["offers"], context.previousOffers);
      alert("Error: " + err.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["offers"] });
    },
  });

  const handleUpdateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingServiceId || !editServiceData.title) return;
    
    updateServiceMutation.mutate({ id: editingServiceId, data: editServiceData });
    setEditingServiceId(null);
  };

  // const handleCreateOffer = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (!newOffer.title || !newOffer.discount) return;
    
  //   createOfferMutation.mutate({ 
  //     ...newOffer,
  //     expiryDate: new Date(Date.now() + 30*24*60*60*1000).toISOString(),
  //     isActive: true
  //   });
  //   setNewOffer({ title: "", discount: "", description: "" });
  //   setIsCreatingOffer(false);
  // };

  // Image upload functions
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload image');
    }
    
    const result = await response.json();
    return result.url;
  };

  const uploadGalleryImages = async (beforeFile: File, afterFile: File): Promise<{beforeImage: string, afterImage: string}> => {
    const formData = new FormData();
    formData.append('beforeImage', beforeFile);
    formData.append('afterImage', afterFile);
    
    const response = await fetch('/api/upload/gallery', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload gallery images');
    }
    
    const result = await response.json();
    return { beforeImage: result.beforeImage, afterImage: result.afterImage };
  };

  const handleServiceImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setServiceImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setServiceImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGalleryImageSelect = (type: 'before' | 'after', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'before') {
        setGalleryBeforeFile(file);
        const reader = new FileReader();
        reader.onload = (e) => {
          setGalleryBeforePreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setGalleryAfterFile(file);
        const reader = new FileReader();
        reader.onload = (e) => {
          setGalleryAfterPreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newService.title || !newService.desc) return;
    
    setIsUploading(true);
    try {
      let imageUrl = newService.image;
      
      if (serviceImageFile) {
        imageUrl = await uploadImage(serviceImageFile);
      }
      
      createServiceMutation.mutate({ 
        ...newService,
        image: imageUrl,
        slug: newService.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
      });
      
      setNewService({ title: "", desc: "", tagline: "", image: "", iconName: "HardHat" });
      setServiceImageFile(null);
      setServiceImagePreview("");
      setIsCreatingService(false);
    } catch (error) {
      alert('Failed to upload image: ' + (error as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreateGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGallery.title || !galleryBeforeFile || !galleryAfterFile) return;
    
    setIsUploading(true);
    try {
      const { beforeImage, afterImage } = await uploadGalleryImages(galleryBeforeFile, galleryAfterFile);
      
      createGalleryMutation.mutate({
        ...newGallery,
        beforeImage,
        afterImage
      });
      
      setNewGallery({ title: "", category: "Roofing", beforeImage: "", afterImage: "" });
      setGalleryBeforeFile(null);
      setGalleryAfterFile(null);
      setGalleryBeforePreview("");
      setGalleryAfterPreview("");
      setIsCreatingGallery(false);
    } catch (error) {
      alert('Failed to upload gallery images: ' + (error as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  // Gallery mutations
  const createGalleryMutation = useMutation({
    mutationFn: async (gallery: any) => {
      const res = await fetch("/api/gallery", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(gallery)
      });
      if (!res.ok) throw new Error("Failed to create gallery item");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery"] });
    },
    onError: (error) => {
      alert("Error: " + error.message);
    },
  });

  const deleteGalleryMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/gallery/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Failed to delete gallery item");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery"] });
    },
    onError: (error) => {
      alert("Error: " + error.message);
    },
  });

  const handleCreateOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOffer.title || !newOffer.discount) return;
    
    createOfferMutation.mutate({ 
      ...newOffer,
      expiryDate: new Date(Date.now() + 30*24*60*60*1000).toISOString(),
      isActive: true
    });
    setNewOffer({ title: "", discount: "", description: "" });
    setIsCreatingOffer(false);
  };

  const handleUpdateOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOfferId || !editOfferData.title || !editOfferData.discount) return;
    
    updateOfferMutation.mutate({ id: editingOfferId, data: editOfferData });
    setEditingOfferId(null);
  };

  const deleteOffer = (id: string) => {
    if (!confirm("Are you sure you want to delete this offer?")) return;
    deleteOfferMutation.mutate(id);
  };

  const deleteService = (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    deleteServiceMutation.mutate(id);
  };

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Overview" },
    { id: "services", icon: Settings, label: "Services" },
    { id: "gallery", icon: Search, label: "Gallery" },
    { id: "offers", icon: TrendingUp, label: "Offers" },
    { id: "reviews", icon: Bell, label: "Reviews" },
    { id: "leads", icon: FileText, label: "Leads" },
  ] as const;

  const stats = statsQuery.data;
  const services = servicesQuery.data || [];
  const gallery = galleryQuery.data || [];
  const leads = leadsQuery.data || [];
  const offers = offersQuery.data || [];
  const isLoading = statsQuery.isLoading || servicesQuery.isLoading || galleryQuery.isLoading || (activeTab === "offers" && offersQuery.isLoading) || (activeTab === "leads" && leadsQuery.isLoading);
  const isSaving = createServiceMutation.isPending || updateServiceMutation.isPending || createOfferMutation.isPending || updateOfferMutation.isPending;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-100 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-accent border-t-zinc-900 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 text-white flex flex-col p-6 hidden md:flex shrink-0">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-brand-accent rounded-xl flex items-center justify-center text-zinc-900">
            <HardHat className="w-6 h-6" />
          </div>
          <div>
            <p className="font-black text-sm uppercase tracking-tighter">Pathibhara Builder</p>
            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest leading-none">Console</p>
          </div>
        </div>

        <nav className="space-y-2 flex-grow">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === item.id 
                  ? "bg-brand-accent text-zinc-900" 
                  : "text-zinc-500 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-red-400 text-sm font-bold transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 lg:p-14 overflow-y-auto pt-32 md:pt-14">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-3xl font-black text-zinc-900 uppercase tracking-tight">
              {navItems.find(i => i.id === activeTab)?.label} Control
            </h1>
            <p className="text-zinc-500 text-sm font-medium mt-1">
              Active Session: <span className="text-zinc-900 font-bold">{user?.email}</span>
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-accent transition-colors">
              Internal Documentation
            </button>
          </div>
        </header>

        {activeTab === "dashboard" && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { label: "Active Projects", value: stats?.activeProjects, icon: HardHat, trend: "+2 this month" },
                { label: "Pending Quotes", value: stats?.pendingQuotes, icon: FileText, trend: "4 high priority" },
                { label: "Quarterly Revenue", value: stats?.totalRevenue, icon: TrendingUp, trend: "+12.4% vs LY" },
                { label: "Active Workforce", value: stats?.staffOnSite, icon: Users, trend: "All sites active" },
              ].map((stat, idx) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-[2rem] border border-zinc-200 shadow-sm"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center text-zinc-400">
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <p className="text-3xl font-black text-zinc-900 mb-1">{stat.value}</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</p>
                  <div className="mt-4 pt-4 border-t border-zinc-50 text-[10px] font-bold text-zinc-500">
                    {stat.trend}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-zinc-200 shadow-sm">
                <h3 className="text-xl font-black text-zinc-900 mb-8">System Activity</h3>
                <div className="space-y-6">
                  {[
                    { project: "Sky Gardens", action: "Site survey completed", time: "2h ago", status: "Done" },
                    { project: "Metro Hub", action: "New quote request", time: "5h ago", status: "Pending" },
                    { project: "Urban Loft", action: "Material delivery scheduled", time: "1d ago", status: "Scheduled" },
                    { project: "North Bridge", action: "Safety audit passed", time: "2d ago", status: "Final" },
                  ].map((log, idx) => (
                    <div key={idx} className="flex items-center justify-between py-4 border-b border-zinc-50 last:border-0">
                      <div className="flex gap-4 items-center">
                        <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-900 font-bold">
                          {log.project[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-zinc-900">{log.project}</p>
                          <p className="text-xs text-zinc-500">{log.action}</p>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <p className="text-[10px] font-bold text-zinc-400">{log.time}</p>
                        <span className="text-[10px] font-black text-brand-accent uppercase">{log.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900 rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 rounded-full blur-[60px] -mr-16 -mt-16"></div>
                <div>
                  <h3 className="text-xl font-black mb-4">Security Protocol</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-8">All admin actions are logged and encrypted. Unauthorized access attempts trigger automatic IP suspension.</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex justify-between items-center">
                      <p className="text-xs font-bold text-brand-accent uppercase">Role</p>
                      <p className="text-sm text-white font-mono">{user?.role.toUpperCase()}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex justify-between items-center">
                      <p className="text-xs font-bold text-brand-accent uppercase">Uptime</p>
                      <p className="text-sm text-white font-mono">99.98%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Services Tab */}
        {activeTab === "services" && (
          <div className="bg-white rounded-[2.5rem] p-10 border border-zinc-200">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-zinc-900">Manage Service Offerings</h3>
              {!isCreatingService && !editingServiceId && (
                <button 
                  onClick={() => setIsCreatingService(true)}
                  className="px-6 py-3 bg-brand-accent text-zinc-900 font-black rounded-xl text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Add New Service
                </button>
              )}
            </div>

            {(isCreatingService || editingServiceId) && (
              <motion.form 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={editingServiceId ? handleUpdateService : handleCreateService}
                className="mb-12 p-8 bg-zinc-50 rounded-3xl border border-zinc-200 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Service Title</label>
                    <input 
                      type="text" 
                      required
                      value={editingServiceId ? editServiceData.title : newService.title}
                      onChange={e => editingServiceId 
                        ? setEditServiceData({...editServiceData, title: e.target.value})
                        : setNewService({...newService, title: e.target.value})
                      }
                      placeholder="e.g. Master Plumbing"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Tagline</label>
                    <input 
                      type="text" 
                      required
                      value={editingServiceId ? editServiceData.tagline : newService.tagline}
                      onChange={e => editingServiceId 
                        ? setEditServiceData({...editServiceData, tagline: e.target.value})
                        : setNewService({...newService, tagline: e.target.value})
                      }
                      placeholder="e.g. Precision Infrastructure"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Banner Image</label>
                    <div className="space-y-3">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleServiceImageSelect}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-accent file:text-zinc-900 hover:file:bg-brand-accent/80"
                      />
                      {serviceImagePreview && (
                        <div className="relative">
                          <img 
                            src={serviceImagePreview} 
                            alt="Preview" 
                            className="w-full h-32 object-cover rounded-xl border border-zinc-200"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setServiceImageFile(null);
                              setServiceImagePreview("");
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Description</label>
                    <textarea 
                      required
                      value={editingServiceId ? editServiceData.desc : newService.desc}
                      onChange={e => editingServiceId 
                        ? setEditServiceData({...editServiceData, desc: e.target.value})
                        : setNewService({...newService, desc: e.target.value})
                      }
                      placeholder="Brief details about the service expertise..."
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors h-[116px] resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Icon Name (Lucide)</label>
                    <select 
                      value={editingServiceId ? editServiceData.iconName : newService.iconName}
                      onChange={e => editingServiceId 
                        ? setEditServiceData({...editServiceData, iconName: e.target.value})
                        : setNewService({...newService, iconName: e.target.value})
                      }
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    >
                      <option value="HardHat">HardHat</option>
                      <option value="Zap">Zap</option>
                      <option value="PencilRuler">PencilRuler</option>
                      <option value="Shield">Shield</option>
                      <option value="Droplets">Droplets</option>
                      <option value="Paintbrush">Paintbrush</option>
                      <option value="Utensils">Utensils</option>
                      <option value="Waves">Waves</option>
                    </select>
                  </div>
                </div>
                <div className="col-span-full flex gap-4">
                  <button 
                    type="submit" 
                    disabled={isSaving || isUploading}
                    className="px-8 py-3 bg-brand-accent text-zinc-900 font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-50"
                  >
                    {isSaving || isUploading ? "Saving..." : editingServiceId ? "Update Service" : "Create Service"}
                  </button>
                  <button 
                    type="button" 
                    disabled={isSaving}
                    onClick={() => {
                      setIsCreatingService(false);
                      setEditingServiceId(null);
                    }}
                    className="px-8 py-3 bg-zinc-200 text-zinc-600 font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid gap-4">
              {services.map((s: any) => (
                <div key={s._id} className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-brand-accent transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-900 rounded-xl overflow-hidden">
                      <img src={s.image} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="font-bold text-zinc-900 block">{s.title}</span>
                      <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{s.tagline}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setEditingServiceId(s._id);
                        setEditServiceData({
                          title: s.title,
                          desc: s.desc,
                          tagline: s.tagline,
                          image: s.image,
                          iconName: s.iconName || "HardHat"
                        });
                        setIsCreatingService(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-4 py-2 text-[10px] font-black uppercase text-zinc-400 hover:text-zinc-900"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => deleteService(s._id)}
                      className="px-4 py-2 text-[10px] font-black uppercase text-red-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {services.length === 0 && (
                <div className="p-12 text-center text-zinc-400 font-bold uppercase tracking-widest italic border border-dashed border-zinc-100 rounded-3xl">
                  No custom services defined in database
                </div>
              )}
            </div>
          </div>
        )}

        {/* Leads Tab */}
        {activeTab === "leads" && (
          <div className="bg-white rounded-[2.5rem] overflow-hidden border border-zinc-200 shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-900 text-white">
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-black">Lead Name</th>
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-black">Service</th>
                  <th className="px-6 py-5 text-[10px] uppercase tracking-widest font-black">Phone</th>
                  <th className="px-10 py-5 text-[10px] uppercase tracking-widest font-black text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {leads.map((lead: any, i: number) => (
                  <tr key={lead._id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-5 font-bold text-zinc-900">{lead.name}</td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1 bg-zinc-100 rounded-lg text-[10px] font-black uppercase text-zinc-500">{lead.service}</span>
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-zinc-400">{lead.phone}</td>
                    <td className="px-10 py-5 text-right">
                      <a 
                        href={`tel:${lead.phone}`}
                        className="bg-zinc-900 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-brand-accent transition-colors"
                      >
                        Contact
                      </a>
                    </td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-20 text-center text-zinc-400 font-bold uppercase tracking-widest italic">No leads detected</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === "gallery" && (
          <div className="bg-white rounded-[2.5rem] p-10 border border-zinc-200">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-zinc-900">Transformation Gallery</h3>
              {!isCreatingGallery && (
                <button 
                  onClick={() => setIsCreatingGallery(true)}
                  className="px-6 py-3 bg-brand-accent text-zinc-900 font-black rounded-xl text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Add New Project
                </button>
              )}
            </div>

            {isCreatingGallery && (
              <motion.form 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleCreateGallery}
                className="mb-12 p-8 bg-zinc-50 rounded-3xl border border-zinc-200 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Project Title</label>
                    <input 
                      type="text" 
                      required
                      value={newGallery.title}
                      onChange={e => setNewGallery({...newGallery, title: e.target.value})}
                      placeholder="e.g. Kitchen Renovation"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Category</label>
                    <select 
                      value={newGallery.category}
                      onChange={e => setNewGallery({...newGallery, category: e.target.value as any})}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    >
                      <option value="Roofing">Roofing</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="Painting">Painting</option>
                      <option value="Kitchen/Bath">Kitchen/Bath</option>
                      <option value="Waterproofing">Waterproofing</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Before Image</label>
                    <div className="space-y-3">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleGalleryImageSelect('before', e)}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-accent file:text-zinc-900 hover:file:bg-brand-accent/80"
                      />
                      {galleryBeforePreview && (
                        <div className="relative">
                          <img 
                            src={galleryBeforePreview} 
                            alt="Before Preview" 
                            className="w-full h-32 object-cover rounded-xl border border-zinc-200"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setGalleryBeforeFile(null);
                              setGalleryBeforePreview("");
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">After Image</label>
                    <div className="space-y-3">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleGalleryImageSelect('after', e)}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-accent file:text-zinc-900 hover:file:bg-brand-accent/80"
                      />
                      {galleryAfterPreview && (
                        <div className="relative">
                          <img 
                            src={galleryAfterPreview} 
                            alt="After Preview" 
                            className="w-full h-32 object-cover rounded-xl border border-zinc-200"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setGalleryAfterFile(null);
                              setGalleryAfterPreview("");
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-span-full flex gap-4">
                  <button 
                    type="submit" 
                    disabled={isUploading}
                    className="px-8 py-3 bg-brand-accent text-zinc-900 font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-50"
                  >
                    {isUploading ? "Uploading..." : "Add to Gallery"}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setIsCreatingGallery(false);
                      setNewGallery({ title: "", category: "Roofing", beforeImage: "", afterImage: "" });
                      setGalleryBeforeFile(null);
                      setGalleryAfterFile(null);
                      setGalleryBeforePreview("");
                      setGalleryAfterPreview("");
                    }}
                    className="px-8 py-3 bg-zinc-200 text-zinc-600 font-black rounded-xl text-[10px] uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item: any) => (
                <div key={item._id} className="relative group rounded-2xl overflow-hidden aspect-video border border-zinc-200">
                  <img src={item.afterImage} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                    <p className="text-white font-black uppercase text-[10px] tracking-widest">{item.title}</p>
                    <button 
                      onClick={() => deleteGalleryMutation.mutate(item._id)}
                      className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {gallery.length === 0 && (
                <div className="col-span-full py-12 text-center text-zinc-400 font-bold uppercase tracking-widest italic border-2 border-dashed border-zinc-100 rounded-[2rem]">
                  Gallery Empty - Add Your First Transformation!
                </div>
              )}
            </div>
          </div>
        )}

        {/* Offers Tab */}
        {activeTab === "offers" && (
          <div className="bg-white rounded-[2.5rem] p-10 border border-zinc-200">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-zinc-900">Promotional Offers</h3>
              {!isCreatingOffer && (
                <button 
                  onClick={() => setIsCreatingOffer(true)}
                  className="px-6 py-3 bg-brand-accent text-zinc-900 font-black rounded-xl text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Create Offer
                </button>
              )}
            </div>

            {isCreatingOffer && (
              <motion.form 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleCreateOffer}
                className="mb-12 p-8 bg-zinc-50 rounded-3xl border border-zinc-200 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Offer Title</label>
                    <input 
                      type="text" 
                      required
                      value={newOffer.title}
                      onChange={e => setNewOffer({...newOffer, title: e.target.value})}
                      placeholder="e.g. Summer Special"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Discount Label</label>
                    <input 
                      type="text" 
                      required
                      value={newOffer.discount}
                      onChange={e => setNewOffer({...newOffer, discount: e.target.value})}
                      placeholder="e.g. 20% OFF"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Description</label>
                    <textarea 
                      value={newOffer.description}
                      onChange={e => setNewOffer({...newOffer, description: e.target.value})}
                      placeholder="Brief details about the offer..."
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors h-[116px] resize-none"
                    />
                  </div>
                </div>
                <div className="col-span-full flex gap-4">
                  <button 
                    type="submit" 
                    disabled={isSaving}
                    className="px-8 py-3 bg-brand-accent text-zinc-900 font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-50"
                  >
                    {isSaving ? "Saving..." : "Save Offer"}
                  </button>
                  <button 
                    type="button" 
                    disabled={isSaving}
                    onClick={() => setIsCreatingOffer(false)}
                    className="px-8 py-3 bg-zinc-200 text-zinc-600 font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </motion.form>
            )}

            {editingOfferId && (
              <motion.form 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleUpdateOffer}
                className="mb-12 p-8 bg-brand-accent/5 rounded-3xl border border-brand-accent/20 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Offer Title</label>
                    <input 
                      type="text" 
                      required
                      value={editOfferData.title}
                      onChange={e => setEditOfferData({...editOfferData, title: e.target.value})}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Discount Label</label>
                    <input 
                      type="text" 
                      required
                      value={editOfferData.discount}
                      onChange={e => setEditOfferData({...editOfferData, discount: e.target.value})}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest mb-2 text-zinc-400">Description</label>
                    <textarea 
                      value={editOfferData.description}
                      onChange={e => setEditOfferData({...editOfferData, description: e.target.value})}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:border-brand-accent transition-colors h-[116px] resize-none"
                    />
                  </div>
                </div>
                <div className="col-span-full flex gap-4">
                  <button 
                    type="submit" 
                    disabled={isSaving}
                    className="px-8 py-3 bg-zinc-900 text-white font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-50"
                  >
                    {isSaving ? "Updating..." : "Update Offer"}
                  </button>
                  <button 
                    type="button" 
                    disabled={isSaving}
                    onClick={() => setEditingOfferId(null)}
                    className="px-8 py-3 bg-zinc-200 text-zinc-600 font-black rounded-xl text-[10px] uppercase tracking-widest disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid gap-4">
              {offers.map((o: any) => (
                <div key={o._id} className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 flex justify-between items-center group">
                   <div className="flex-grow">
                     <div className="flex items-center gap-3 mb-2">
                       <h4 className="font-bold text-zinc-900">{o.title}</h4>
                       <span className="bg-brand-accent text-zinc-900 px-3 py-1 rounded-lg text-[10px] font-black uppercase">{o.discount}</span>
                     </div>
                     <p className="text-sm text-zinc-500 italic">{o.description || o.desc}</p>
                   </div>
                   <div className="flex items-center gap-2">
                     <button 
                       onClick={() => {
                         setEditingOfferId(o._id);
                         setEditOfferData({ 
                           title: o.title, 
                           discount: o.discount, 
                           description: o.description || o.desc || "" 
                         });
                         setIsCreatingOffer(false);
                         window.scrollTo({ top: 0, behavior: 'smooth' });
                       }}
                       className="px-3 py-1.5 text-[10px] font-black uppercase text-zinc-400 hover:text-zinc-900 transition-colors"
                     >
                       Edit
                     </button>
                     <button 
                       onClick={() => deleteOffer(o._id)}
                       className="p-3 text-red-400 hover:text-red-600 transition-colors"
                     >
                       <Trash2 className="w-5 h-5" />
                     </button>
                   </div>
                </div>
              ))}
              {offers.length === 0 && (
                <div className="p-12 text-center text-zinc-400 font-bold uppercase tracking-widest italic">No active offers</div>
              )}
            </div>
          </div>
        )}

        {/* Reviews placeholder */}
        {activeTab === "reviews" && (
          <div className="bg-white rounded-[2.5rem] p-20 border border-zinc-200 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-300 mb-6">
              <Bell className="w-10 h-10 animate-spin-slow" />
            </div>
            <h3 className="text-2xl font-black text-zinc-900 mb-4 uppercase italic">Review Orchestration</h3>
            <p className="text-zinc-500 max-w-sm font-medium">Customer feedback engine is currently aggregating sentiment data. Integration completion slated for next cycle.</p>
          </div>
        )}
      </main>
    </div>
  );
}
