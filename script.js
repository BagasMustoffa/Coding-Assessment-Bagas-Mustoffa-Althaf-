function isPrime(n) {
    n = Number(n);

    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;

    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

function checkPrime() {
    const value = document.getElementById("numberInput").value;
    const resultText = document.getElementById("result");

    if (value === "") {
        resultText.textContent = "Masukkan Angka!";
        resultText.style.color = "red";
        return;
    }

    const num = Number(value);

    if (isPrime(num)) {
        resultText.textContent = `Angka ${num} Adalah Prima`;
        resultText.style.color = "green";
    } else {
        resultText.textContent = `Angka ${num} Bukan Prima`;
        resultText.style.color = "red";
    }
}
