function aturTampilanKunci() {
    let algoritma = document.getElementById("algoritma").value;
    let grupKunciTeks = document.getElementById("grupKunciTeks");
    let grupKunciAngka = document.getElementById("grupKunciAngka");
    let labelKunciTeks = document.getElementById("labelKunciTeks");

    if (algoritma === "affine") {
        grupKunciTeks.classList.add("hidden");
        grupKunciAngka.classList.remove("hidden");
    } 
    else {
        grupKunciTeks.classList.remove("hidden");
        grupKunciAngka.classList.add("hidden");

        if (algoritma === "hill") {
            labelKunciTeks.innerText = "Kunci Teks (Khusus Hill harus tepat 4 Huruf, misal: HELP):";
        } else if (algoritma === "enigma") {
            labelKunciTeks.innerText = "Kunci Teks (Khusus Enigma harus tepat 3 Huruf, misal: ABC):";
        } else {
            labelKunciTeks.innerText = "Kunci Teks (Misal: KAMPUS):";
        }
    }
}

window.onload = aturTampilanKunci;

function prosesKriptografi() {
    let text = document.getElementById("inputText").value;
    let algoritma = document.getElementById("algoritma").value;
    let aksi = document.getElementById("aksi").value;
    let result = "";

    if (algoritma === "affine") {
        let a = parseInt(document.getElementById("keyA").value);
        let b = parseInt(document.getElementById("keyB").value);

        if (isNaN(a) || isNaN(b) || text.trim() === "") {
            alert("Harap isi teks input, Kunci A, dan Kunci B dengan benar!");
            return;
        }

        if (aksi === "enkripsi") result = affineEncrypt(text, a, b);
        else if (aksi === "dekripsi") result = affineDecrypt(text, a, b);
    } 
    else {
        let keyText = document.getElementById("keyText").value;

        if (keyText.trim() === "" || text.trim() === "") {
            alert("Harap isi teks input dan Kunci Teks!");
            return;
        }

        if (algoritma === "vigenere") {
            result = aksi === "enkripsi" ? vigenereEncrypt(text, keyText) : vigenereDecrypt(text, keyText);
        } else if (algoritma === "playfair") {
            result = aksi === "enkripsi" ? playfairEncrypt(text, keyText) : playfairDecrypt(text, keyText);
        } else if (algoritma === "hill") {
            result = aksi === "enkripsi" ? hillEncrypt(text, keyText) : hillDecrypt(text, keyText);
        } else if (algoritma === "enigma") { 
            result = aksi === "enkripsi" ? enigmaEncrypt(text, keyText) : enigmaDecrypt(text, keyText);
        }
    }

    document.getElementById("outputText").value = result;
}