import React, { useState } from 'react';
import { Plus, Edit, Trash2, Eye, X } from 'lucide-react';
import { useShopContext } from '../context/ShopContext';

const AdminDashboard: React.FC = () => {
  const { products, addProduct, deleteProduct } = useShopContext();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    description: '',
    image: '',
    category: '',
    stock: 0
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProduct) {
      // For now, we'll just delete the old product and add the new one
      // since our ShopContext doesn't have an update function
      deleteProduct(editingProduct.id);
      addProduct(formData);
      setEditingProduct(null);
    } else {
      // Add new product
      addProduct(formData);
    }
    
    setFormData({
      name: '',
      price: 0,
      description: '',
      image: '',
      category: '',
      stock: 0
    });
    setShowForm(false);
  };

  const handleEdit = (product: any) => {
    setFormData({
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image,
      category: product.category,
      stock: product.stock
    });
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    if (showForm) {
      setFormData({
        name: '',
        price: 0,
        description: '',
        image: '',
        category: '',
        stock: 0
      });
      setEditingProduct(null);
    }
  };

  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: '#0A1F44' }}
    >
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <button
            onClick={toggleForm}
            className="flex items-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            <Plus className="mr-2" size={18} /> {editingProduct ? 'Update Product' : 'Add Product'}
          </button>
        </div>

        {showForm && (
          <div 
            className="mb-8 p-6 rounded-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-white">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button 
                onClick={toggleForm}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Stock</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                    required
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-gray-300 mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                    required
                  ></textarea>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-gray-300 mb-2">Image URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                  />
                </div>
              </div>
              
              <div className="mt-6">
                <button
                  type="submit"
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">Manage Products</h2>
          
          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-300">No products available. Add your first product!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr 
                    className="border-b border-gray-700"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    <th className="py-3 px-4 text-left text-gray-300">Name</th>
                    <th className="py-3 px-4 text-left text-gray-300">Price</th>
                    <th className="py-3 px-4 text-left text-gray-300">Category</th>
                    <th className="py-3 px-4 text-left text-gray-300">Stock</th>
                    <th className="py-3 px-4 text-left text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr 
                      key={product.id}
                      className="border-b border-gray-800 hover:bg-gray-800/30"
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                      }}
                    >
                      <td className="py-3 px-4 text-white">{product.name}</td>
                      <td className="py-3 px-4 text-yellow-500">${product.price.toFixed(2)}</td>
                      <td className="py-3 px-4 text-gray-300">{product.category}</td>
                      <td className="py-3 px-4 text-gray-300">{product.stock}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 text-blue-400 hover:text-blue-300 rounded-lg hover:bg-blue-900/30"
                            title="Edit"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-2 text-red-400 hover:text-red-300 rounded-lg hover:bg-red-900/30"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;