/**
 * Menghitung faktorial dari bilangan bulat positif n menggunakan rekursi.
 * Faktorial n! = n * (n-1) * (n-2) * ... * 1
 */
function factorial(n) {
  // Base Case: 0! dan 1! adalah 1
  if (n === 0 || n === 1) {
    return 1;
  }
  
  // Recursive Case: n! = n * (n-1)!
  return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;