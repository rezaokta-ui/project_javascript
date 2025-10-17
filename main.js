import { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder } from './orders.js';

// Pastikan orders dimulai dari array kosong, sehingga ID akan terurut secara logis (walaupun unik)

addOrder('Alice', [
  { name: 'Nasi Goreng', price: 20000 },
  { name: 'Teh Manis', price: 5000 }
]); // Order 1 (ID_Alice), Total: 25000, Status: Menunggu

addOrder('Bob', [
  { name: 'Mie Goreng', price: 15000 },
  { name: 'Kopi', price: 10000 }
]); // Order 2 (ID_Bob), Total: 25000, Status: Menunggu

console.log('--- Pesanan Awal ---');
console.log(orders);
// Output yang diharapkan: Daftar 2 pesanan dengan status 'Menunggu'

// Mengambil ID untuk pembaruan dan penghapusan
const aliceId = orders[0].id;
const bobId = orders[1].id;

updateOrderStatus(aliceId, 'Diproses');
updateOrderStatus(bobId, 'Selesai');

console.log('\n--- Setelah Pembaruan Status ---');
console.log(orders);
// Output yang diharapkan: Alice -> 'Diproses', Bob -> 'Selesai'

console.log('\n--- Total Pendapatan dari Order Selesai ---');
console.log(calculateTotalRevenue());
// Output yang diharapkan: 25000 (Hanya dari pesanan Bob)

deleteOrder(aliceId);

console.log('\n--- Setelah Penghapusan Pesanan Alice ---');
console.log(orders);
// Output yang diharapkan: Hanya menyisakan pesanan Bob