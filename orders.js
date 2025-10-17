// orders.js

// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// TODO: buatlah variabel yang menampung data orders
let orders = [];

// Helper function untuk menghitung total harga dari item
const calculatePrice = (items) => {
  return items.reduce((total, item) => total + item.price, 0);
};

// TODO: selesaikan fungsi addOrder
function addOrder(customerName, items) {
  const totalPrice = calculatePrice(items);

  const newOrder = {
    id: generateUniqueId(), // ID unik
    customerName: customerName,
    items: items,
    totalPrice: totalPrice,
    status: 'Menunggu', // Status awal
  };

  orders.push(newOrder);
}

// TODO: selesaikan fungsi updateOrderStatus
function updateOrderStatus(orderId, status) {
  // Menggunakan map untuk membuat array baru (immutable jika bisa, tapi di sini memodifikasi order di tempat)
  // Cara yang lebih baik: menggunakan findIndex dan mengganti objek secara immutable
  const orderIndex = orders.findIndex(order => order.id === orderId);

  if (orderIndex !== -1) {
    // Membuat objek baru untuk menjaga immutability (jika diperlukan)
    const updatedOrder = {
      ...orders[orderIndex], // Copy properti lama
      status: status,       // Ubah status
    };
    
    // Mengganti objek lama dengan objek baru di array
    orders[orderIndex] = updatedOrder;
  }
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
function calculateTotalRevenue() {
  // 1. Filter order yang berstatus 'Selesai'
  const completedOrders = orders.filter(order => order.status === 'Selesai');
  
  // 2. Gunakan reduce untuk mengakumulasi totalPrice
  return completedOrders.reduce((totalRevenue, order) => totalRevenue + order.totalPrice, 0);
}

// TODO: selesaikan fungsi deleteOrder
function deleteOrder(id) {
  // Menggunakan filter untuk membuat array baru, hanya menyisakan order yang ID-nya tidak cocok
  orders = orders.filter(order => order.id !== id);
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };