
import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface AdminViewProps {
    setView: (view: any) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ setView }) => {
    const [session, setSession] = useState<any>(null);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Product Form State
    const [products, setProducts] = useState<Product[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [newProduct, setNewProduct] = useState<Partial<Product>>({
        name: '',
        price: 0,
        description: '',
        category: 'Workstations',
        specs: []
    });

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (session) {
            fetchProducts();
        }
    }, [session]);

    const fetchProducts = async () => {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching products:', error);
        } else {
            setProducts(data || []);
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { error } = await supabase.auth.signInWithOtp({ email });
        if (error) {
            setMessage(error.message);
        } else {
            setMessage('Check your email for the login link!');
        }
        setLoading(false);
    };

    const handleSeedDatabase = async () => {
        if (!confirm('This will upload initial products to the database. Continue?')) return;
        setLoading(true);

        // Map existing constant products to Supabase format
        const productsToInsert = PRODUCTS.map(p => ({
            name: p.name,
            price: p.price,
            image: p.image,
            badge: p.badge,
            specs: p.specs,
            description: 'High-end workstation component', // Default description
            category: 'Workstations' // Default category
        }));

        const { error } = await supabase.from('products').insert(productsToInsert);

        if (error) {
            alert('Error seeding database: ' + error.message);
        } else {
            alert('Database seeded successfully!');
            fetchProducts();
        }
        setLoading(false);
    };

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this product?')) return;

        const { error } = await supabase.from('products').delete().eq('id', id);
        if (error) {
            alert('Error deleting product');
        } else {
            fetchProducts();
        }
    };

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProduct.name || !newProduct.price) return;

        setLoading(true);
        const { error } = await supabase.from('products').insert([newProduct]);

        if (error) {
            alert('Error adding product: ' + error.message);
        } else {
            setIsEditing(false);
            setNewProduct({ name: '', price: 0, category: 'Workstations', specs: [] });
            fetchProducts();
        }
        setLoading(false);
    };

    if (!session) {
        return (
            <div className="flex h-screen items-center justify-center bg-background px-6">
                <div className="w-full max-w-md rounded-2xl border border-white/5 bg-surface p-8">
                    <h1 className="mb-6 text-2xl font-bold text-white">Admin Access</h1>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-lg border border-white/10 bg-card px-4 py-3 text-white focus:border-primary focus:outline-none"
                                placeholder="admin@example.com"
                                required
                            />
                        </div>
                        <button
                            disabled={loading}
                            className="w-full rounded-lg bg-primary py-3 font-bold text-white transition-all hover:brightness-110 disabled:opacity-50"
                        >
                            {loading ? 'Sending Magic Link...' : 'Send Login Link'}
                        </button>
                        {message && <p className="text-center text-sm text-primary">{message}</p>}
                    </form>
                    <button onClick={() => setView('home')} className="mt-6 w-full text-center text-xs font-bold text-slate-500 hover:text-white">
                        Return to Store
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background p-6 lg:p-12">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black text-white">Dashboard</h1>
                        <p className="text-slate-500">Manage your inventory.</p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={handleSeedDatabase}
                            className="rounded-lg border border-primary/20 bg-primary/10 px-6 py-3 font-bold text-primary hover:bg-primary/20"
                        >
                            Seed Database
                        </button>
                        <button
                            onClick={() => supabase.auth.signOut()}
                            className="rounded-lg border border-white/10 bg-card px-6 py-3 font-bold text-white hover:bg-white/5"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">Products ({products.length})</h2>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                            >
                                <span className="material-symbols-outlined text-lg">{isEditing ? 'close' : 'add'}</span>
                                {isEditing ? 'Cancel' : 'Add Product'}
                            </button>
                        </div>

                        {isEditing && (
                            <form onSubmit={handleAddProduct} className="mb-8 rounded-xl border border-white/10 bg-card p-6 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Name</label>
                                        <input
                                            className="w-full rounded-lg border border-white/10 bg-background px-4 py-2 text-white"
                                            value={newProduct.name}
                                            onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Price</label>
                                        <input
                                            type="number"
                                            className="w-full rounded-lg border border-white/10 bg-background px-4 py-2 text-white"
                                            value={newProduct.price}
                                            onChange={e => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })}
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Image URL</label>
                                        <input
                                            className="w-full rounded-lg border border-white/10 bg-background px-4 py-2 text-white"
                                            value={newProduct.image || ''}
                                            onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>
                                <button className="w-full rounded-lg bg-primary py-3 font-bold text-white hover:brightness-110">
                                    Save Product
                                </button>
                            </form>
                        )}

                        <div className="space-y-4">
                            {products.map(p => (
                                <div key={p.id} className="flex items-center gap-4 rounded-xl border border-white/5 bg-card p-4 transition-all hover:border-primary/20">
                                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-background">
                                        {p.image && <img src={p.image} className="h-full w-full object-cover" />}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-white">{p.name}</h3>
                                        <p className="text-sm text-slate-500">${p.price}</p>
                                    </div>
                                    <button
                                        onClick={(e) => handleDelete(p.id, e)}
                                        className="flex h-10 w-10 items-center justify-center rounded-lg text-red-500 hover:bg-red-500/10"
                                    >
                                        <span className="material-symbols-outlined">delete</span>
                                    </button>
                                </div>
                            ))}
                            {products.length === 0 && (
                                <div className="p-8 text-center text-slate-500 border border-dashed border-white/10 rounded-xl">
                                    No products found. Seed the database or add one manually.
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <div className="rounded-xl border border-white/5 bg-surface p-6">
                            <h3 className="mb-4 text-lg font-bold text-white">Quick Stats</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-white/5 pb-4">
                                    <span className="text-slate-500">Total Products</span>
                                    <span className="font-bold text-white">{products.length}</span>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-4">
                                    <span className="text-slate-500">Total Value</span>
                                    <span className="font-bold text-white">
                                        ${products.reduce((acc, p) => acc + (p.price || 0), 0).toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminView;
