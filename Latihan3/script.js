// Kalkulator menggunakan arrow function dan spread operator
const calculator = (operator, ...numbers) => {
    switch (operator) {
        case '+': return numbers.reduce((acc, num) => acc + num, 0);
        case '-': return numbers.reduce((acc, num) => acc - num);
        case '*': return numbers.reduce((acc, num) => acc * num, 1);
        case '/': return numbers.reduce((acc, num) => acc / num);
        case '%': return numbers.reduce((acc, num) => acc % num);
        default: return "Operator tidak valid";
    }
};

// Fungsi untuk mengambil nilai input dan menghitung hasil
const hitung = (operator) => {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("hasil").innerText = "Masukkan angka yang valid!";
        return;
    }

    let hasil = calculator(operator, num1, num2);
    document.getElementById("hasil").innerText = `Hasil: ${hasil}`;
};
