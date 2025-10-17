/**
 * TODO
 * Selesaikan kode pembuatan class Inventory dengan ketentuan:
 * - Memiliki properti `items` untuk menampung daftar item dalam bentuk array.
 * - Memiliki method `addItem` untuk menambahkan item ke properti `items`.
 * - Memiliki method `removeItem` untuk menghapus item berdasarkan `id`.
 * - Memiliki method `listItems` untuk mengembalikan string yang merupakan informasi detail barang (dipanggil dari fungs `item.displayDetails()`).
 */

class Inventory {
  // Constructor untuk menginisialisasi properti items sebagai array kosong
  constructor() {
    this.items = [];
  }

  // Method untuk menambahkan objek Item ke array items
  addItem(item) {
    this.items.push(item);
  }

  // Method untuk menghapus item berdasarkan ID
  removeItem(id) {
    // Menggunakan filter untuk membuat array baru tanpa item dengan ID yang cocok
    this.items = this.items.filter(item => item.id !== id);
  }

  // Method untuk mengembalikan string detail dari semua item
  listItems() {
    // Menggunakan map untuk memanggil displayDetails() pada setiap item
    // Kemudian menggunakan join('\n') untuk menggabungkan menjadi satu string dengan baris baru
    return this.items.map(item => item.displayDetails()).join('\n');
  }
}


// Jangan hapus kode di bawah ini!
export default Inventory;