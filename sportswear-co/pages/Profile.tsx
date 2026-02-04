import React, { useState, useEffect } from 'react';
import { User as UserIcon, Package, Heart, MapPin, Settings, LogOut, Edit, Camera, Lock, Shield, ChevronRight, Bell, CreditCard, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import orderService, { Order } from '../src/services/orderService';
import userService, { UpdateProfileRequest } from '../src/services/userService';
import wishlistService from '../src/services/wishlistService';
import addressService from '../src/services/addressService';
import { Wishlist, Address, CreateAddressRequest } from '../types';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [orders, setOrders] = useState<Order[]>([]);
    const [wishlist, setWishlist] = useState<Wishlist[]>([]);
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [newAddress, setNewAddress] = useState<CreateAddressRequest>({ street: '', city: '', state: '', zipCode: '', country: '', isDefault: false });

    // Profile Edit State
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [editProfileData, setEditProfileData] = useState<UpdateProfileRequest>({ fullName: '', address: '', phoneNumber: '' });

    useEffect(() => {
        if (!user) return;

        if (activeTab === 'orders') {
            orderService.getMyOrders()
                .then(setOrders)
                .catch(err => console.error("Failed to fetch orders", err));
        } else if (activeTab === 'wishlist') {
            wishlistService.getWishlist()
                .then(setWishlist)
                .catch(err => console.error("Failed to fetch wishlist", err));
        } else if (activeTab === 'addresses') {
            addressService.getAddresses()
                .then(setAddresses)
                .catch(err => console.error("Failed to fetch addresses", err));
        }
    }, [activeTab, user]);

    const handleUpdateProfile = async () => {
        try {
            await userService.updateProfile(editProfileData);
            setIsEditingProfile(false);
            alert('Profile updated! (Please refresh to see changes or re-login)');
        } catch (error) {
            console.error("Failed to update profile", error);
            alert('Failed to update profile');
        }
    };

    const handleCreateAddress = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const created = await addressService.createAddress(newAddress);
            setAddresses([created, ...addresses]);
            setShowAddressForm(false);
            setNewAddress({ street: '', city: '', state: '', zipCode: '', country: '', isDefault: false });
        } catch (error) {
            console.error("Failed to create address", error);
        }
    };

    const handleDeleteAddress = async (id: string) => {
        if (!window.confirm('Delete this address?')) return;
        try {
            await addressService.deleteAddress(id);
            setAddresses(addresses.filter(a => a.id !== id));
        } catch (error) {
            console.error("Failed to delete address", error);
        }
    };

    const handleRemoveFromWishlist = async (productId: string) => {
        try {
            await wishlistService.removeFromWishlist(productId);
            setWishlist(wishlist.filter(w => w.productId !== productId));
        } catch (error) {
            console.error("Failed to remove from wishlist", error);
        }
    };

    const startEditing = () => {
        if (user) {
            setEditProfileData({
                fullName: user.fullName || '',
                address: user.address || '',
                phoneNumber: user.phoneNumber || ''
            });
            setIsEditingProfile(true);
        }
    };

    const navItems = [
        { id: 'profile', label: 'My Profile', icon: UserIcon },
        { id: 'orders', label: 'Order History', icon: Package },
        { id: 'wishlist', label: 'Wishlist', icon: Heart, badge: 3 },
        { id: 'addresses', label: 'Addresses', icon: MapPin },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'profile':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-gray-900">Personal Information</h3>
                                {!isEditingProfile ? (
                                    <button onClick={startEditing} className="text-blue-600 text-sm font-medium hover:underline">Edit</button>
                                ) : (
                                    <button onClick={() => setIsEditingProfile(false)} className="text-gray-500 text-sm font-medium hover:underline">Cancel</button>
                                )}
                            </div>

                            {!isEditingProfile ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* View Mode */}
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                                        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-900 flex items-center gap-2">
                                            <UserIcon size={16} className="text-gray-400" />
                                            {user.fullName}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                                        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-900 flex items-center gap-2">
                                            <span className="text-gray-400 text-sm">@</span>
                                            {user.email}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Address</label>
                                        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-900 flex items-center gap-2">
                                            <MapPin size={16} className="text-gray-400" />
                                            {user.address || 'N/A'}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Phone Number</label>
                                        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-900 flex items-center gap-2">
                                            <span className="text-gray-400 text-sm">#</span>
                                            {user.phoneNumber || 'N/A'}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6">
                                    {/* Edit Mode */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                        <input
                                            type="text"
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                            value={editProfileData.fullName}
                                            onChange={e => setEditProfileData({ ...editProfileData, fullName: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Address</label>
                                        <input
                                            type="text"
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                            value={editProfileData.address}
                                            onChange={e => setEditProfileData({ ...editProfileData, address: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                                        <input
                                            type="text"
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                            value={editProfileData.phoneNumber}
                                            onChange={e => setEditProfileData({ ...editProfileData, phoneNumber: e.target.value })}
                                        />
                                    </div>
                                    <div className="flex justify-end mt-4">
                                        <button onClick={handleUpdateProfile} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Save Changes</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                );

            case 'orders':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-lg font-bold text-gray-900">Order History</h3>
                        {orders.length === 0 ? (
                            <div className="bg-white rounded-2xl shadow-sm p-12 text-center text-gray-500">
                                <Package size={48} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-lg font-medium">No orders found</p>
                                <p className="text-sm">Start shopping to see your orders here.</p>
                            </div>
                        ) : (
                            orders.map((order) => (
                                <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <span className="font-bold text-gray-900">#{order.id.substring(0, 8)}</span>
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-500">{new Date(order.orderDate).toLocaleDateString()}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-gray-900">${order.totalAmount.toFixed(2)}</span>
                                            <button className="text-blue-600 text-sm font-semibold hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex gap-4 overflow-x-auto pb-2">
                                            {order.items.map((item, idx) => (
                                                <div key={idx} className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 border border-gray-100">
                                                    <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover rounded-lg" />
                                                </div>
                                            ))}
                                            {order.items.length > 3 && (
                                                <div className="w-20 h-20 bg-gray-50 rounded-lg flex-shrink-0 border border-gray-100 flex items-center justify-center text-gray-400 font-medium">
                                                    +{order.items.length - 3}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                );

            case 'wishlist':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-lg font-bold text-gray-900">My Wishlist</h3>
                        {wishlist.length === 0 ? (
                            <p>No items in wishlist.</p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {wishlist.map((item) => (
                                    <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group">
                                        <div className="relative aspect-square bg-gray-100">
                                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                                            <button
                                                onClick={() => handleRemoveFromWishlist(item.productId)}
                                                className="absolute top-2 right-2 p-2 bg-white rounded-full text-red-500 hover:bg-red-50 shadow-sm transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <h4 className="font-bold text-gray-900 truncate">{item.product.name}</h4>
                                            <p className="text-gray-500 text-sm mb-2">{item.product.category}</p>
                                            <div className="flex justify-between items-center">
                                                <span className="font-bold text-gray-900">${item.product.price.toFixed(2)}</span>
                                                <button
                                                    onClick={() => navigate(`/product/${item.product.id}`)}
                                                    className="text-blue-600 text-sm font-bold"
                                                >
                                                    View Product
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );

            case 'addresses':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-bold text-gray-900">Saved Addresses</h3>
                            <button onClick={() => setShowAddressForm(true)} className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                                + Add New
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {addresses.map((addr) => (
                                <div key={addr.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 relative">
                                    {addr.isDefault && (
                                        <span className="absolute top-4 right-4 bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                                            Default
                                        </span>
                                    )}
                                    <div className="flex items-center gap-2 mb-4">
                                        <MapPin className="text-gray-400" size={20} />
                                        <span className="font-bold text-gray-900">{addr.isDefault ? 'Default Address' : 'Address'}</span>
                                    </div>
                                    <div className="text-sm text-gray-600 space-y-1 mb-6">
                                        <p className="font-medium text-gray-900">{user.fullName}</p>
                                        <p>{addr.street}</p>
                                        <p>{addr.city}, {addr.zipCode}</p>
                                        <p>{addr.country}</p>
                                    </div>
                                    <div className="flex gap-3 text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-700" onClick={() => alert('Edit not implemented yet')}>Edit</button>
                                        <span className="text-gray-300">|</span>
                                        <button className="text-red-500 hover:text-red-600" onClick={() => handleDeleteAddress(addr.id)}>Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {showAddressForm && (
                            <form onSubmit={handleCreateAddress} className="bg-white rounded-2xl shadow-sm p-6 mt-6 border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-4">Add New Address</h4>
                                <div className="grid grid-cols-1 gap-4">
                                    <input type="text" placeholder="Street" className="border p-2 rounded" value={newAddress.street} onChange={e => setNewAddress({ ...newAddress, street: e.target.value })} required />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="City" className="border p-2 rounded" value={newAddress.city} onChange={e => setNewAddress({ ...newAddress, city: e.target.value })} required />
                                        <input type="text" placeholder="Zip Code" className="border p-2 rounded" value={newAddress.zipCode} onChange={e => setNewAddress({ ...newAddress, zipCode: e.target.value })} />
                                    </div>
                                    <input type="text" placeholder="Country" className="border p-2 rounded" value={newAddress.country} onChange={e => setNewAddress({ ...newAddress, country: e.target.value })} />
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" checked={newAddress.isDefault} onChange={e => setNewAddress({ ...newAddress, isDefault: e.target.checked })} />
                                        Set as Default
                                    </label>
                                    <div className="flex gap-2 justify-end">
                                        <button type="button" onClick={() => setShowAddressForm(false)} className="px-4 py-2 border rounded">Cancel</button>
                                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
                                    </div>
                                </div>
                            </form>
                        )}

                    </div>
                );

            case 'settings':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <h3 className="text-lg font-bold text-gray-900">Account Settings</h3>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Bell size={18} className="text-blue-600" /> Notifications
                                </h4>
                                <div className="space-y-4">
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-gray-700 text-sm">Order updates via Email</span>
                                        <input type="checkbox" defaultChecked className="w-10 h-6 bg-gray-200 rounded-full appearance-none checked:bg-blue-600 transition-colors relative after:absolute after:top-1 after:left-1 after:bg-white after:w-4 after:h-4 after:rounded-full after:transition-all checked:after:translate-x-4" />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-gray-700 text-sm">New arrivals and promotions</span>
                                        <input type="checkbox" className="w-10 h-6 bg-gray-200 rounded-full appearance-none checked:bg-blue-600 transition-colors relative after:absolute after:top-1 after:left-1 after:bg-white after:w-4 after:h-4 after:rounded-full after:transition-all checked:after:translate-x-4" />
                                    </label>
                                </div>
                            </div>

                            <div className="p-6">
                                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Lock size={18} className="text-blue-600" /> Security
                                </h4>
                                <button className="w-full text-left flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors mb-3">
                                    <span className="text-gray-700 text-sm font-medium">Change Password</span>
                                    <ChevronRight size={16} className="text-gray-400" />
                                </button>
                                <button className="w-full text-left flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                                    <span className="text-gray-700 text-sm font-medium">Two-Factor Authentication</span>
                                    <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">Enabled</span>
                                </button>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full lg:w-64 flex-shrink-0">
                        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 text-center">
                            <div className="relative inline-block mb-4">
                                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto overflow-hidden">
                                    <span className="text-red-300 text-4xl font-bold">{user.fullName.substring(0, 2).toUpperCase()}</span>
                                </div>
                                <button className="absolute bottom-0 right-0 bg-white p-1.5 rounded-full shadow-md border border-gray-100 text-gray-600 hover:text-blue-600">
                                    <Camera size={14} />
                                </button>
                            </div>
                            <h2 className="text-lg font-bold text-gray-900">{user.fullName}</h2>
                            <p className="text-sm text-gray-500 mb-4">{user.email}</p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
                            <nav className="flex flex-col">
                                {navItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`flex items-center justify-between px-6 py-4 text-sm font-medium transition-colors ${activeTab === item.id
                                            ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <item.icon size={20} />
                                            {item.label}
                                        </div>
                                        {item.badge && (
                                            <span className="bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                                                {item.badge}
                                            </span>
                                        )}
                                    </button>
                                ))}
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 border-l-4 border-transparent transition-colors mt-2"
                                >
                                    <LogOut size={20} />
                                    Log Out
                                </button>
                            </nav>
                        </div>

                        {/* Loyalty Card */}
                        <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Loyalty Points</p>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <h3 className="text-3xl font-bold">2,450</h3>
                                    <span className="text-sm text-blue-400">pts</span>
                                </div>

                                <div className="w-full bg-slate-700 h-1.5 rounded-full mb-2">
                                    <div className="bg-blue-500 h-1.5 rounded-full w-3/4"></div>
                                </div>
                                <p className="text-xs text-slate-400">550 pts to Platinum Status</p>
                            </div>
                            <div className="absolute right-[-10px] bottom-[-10px] text-slate-800 pointer-events-none">
                                <Shield size={80} strokeWidth={1} />
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Header Card */}
                        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-400">
                                    <UserIcon size={32} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h1 className="text-2xl font-bold text-gray-900 capitalize">
                                            {activeTab === 'profile' ? `Welcome, ${user.fullName}` : navItems.find(i => i.id === activeTab)?.label}
                                        </h1>
                                    </div>
                                    <p className="text-gray-500 text-sm">Manage your {activeTab} and account details</p>
                                </div>
                            </div>
                        </div>

                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
