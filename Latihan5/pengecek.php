<?php
function cekBilangan($angka) {
    if ($angka > 0) {
        return "Bilangan $angka adalah positif.";
    } elseif ($angka < 0) {
        return "Bilangan $angka adalah negatif.";
    } else {
        return "Bilangan $angka adalah nol.";
    }
}

// Contoh pengecekan untuk angka -5
$angka = -5;
echo cekBilangan($angka);
?>
