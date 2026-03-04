// Fungsi untuk menghitung deret Fibonacci
const fibonacci = (n) => {
    let fibo = [0, 1];
    for (let i = 2; i < n; i++) {
        fibo.push(fibo[i - 1] + fibo[i - 2]);
    }
    return fibo;
};

// Fungsi untuk menampilkan Fibonacci di halaman HTML
const tampilkanFibonacci = () => {
    let jumlah = document.getElementById("jumlah").value;
    
    if (jumlah < 1) {
        document.getElementById("hasil").innerText = "Masukkan angka lebih dari 0!";
        return;
    }

    let hasil = fibonacci(parseInt(jumlah)).join(", ");
    document.getElementById("hasil").innerText = hasil;
};
