/**
 * Menghasilkan deret Fibonacci hingga elemen ke-n menggunakan rekursi.
 * F(n) = F(n-1) + F(n-2)
 */
function fibonacci(n, memo = [0, 1]) {
  // Base Case 1: Jika n=0, kembalikan hanya [0]
  if (n === 0) {
    return [0];
  }
  
  // Base Case 2: Jika n=1, kembalikan [0, 1]
  if (n === 1) {
    return memo;
  }
  
  // Recursive Case: Lanjutkan rekursi untuk mendapatkan deret hingga n-1
  const prevFib = fibonacci(n - 1, memo);

  // Hitung elemen Fibonacci ke-n
  const nextVal = prevFib[prevFib.length - 1] + prevFib[prevFib.length - 2];
  
  // Tambahkan elemen baru dan kembalikan array yang diperbarui (Immutability)
  // Catatan: Agar output sesuai dengan format yang diminta (array bertambah setiap iterasi),
  // kita perlu memodifikasi mekanisme rekursi standar F(n)=F(n-1)+F(n-2)
  // menjadi mekanisme pembangun array.
  
  return [...prevFib, nextVal];
}

// Catatan: Jika Anda ingin menghitung HANYA nilai Fibonacci ke-n, kode akan lebih sederhana:
/*
function fibonacciValue(n) {
  if (n <= 1) return n;
  return fibonacciValue(n - 1) + fibonacciValue(n - 2);
}
*/

// Namun, karena output yang diminta adalah array deret yang bertambah,
// kita gunakan implementasi pembangunan array di atas.

// Jangan hapus kode di bawah ini!
export default fibonacci;