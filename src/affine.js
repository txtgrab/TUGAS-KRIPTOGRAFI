function modInverse(a, m) {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) {
            return x;
        }
    }
    return -1;
}

function affineEncrypt(text, a, b) {
    let result = "";
    text = text.toUpperCase().replace(/[^A-Z]/g, ""); 
    
    for (let i = 0; i < text.length; i++) {
        let x = text.charCodeAt(i) - 65;
        let encryptedChar = ((a * x + b) % 26 + 26) % 26; 
        result += String.fromCharCode(encryptedChar + 65);
    }
    return result;
}

function affineDecrypt(text, a, b) {
    let result = "";
    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    
    let a_inv = modInverse(a, 26);
    if (a_inv === -1) {
        return "ERROR: Kunci A harus koprima dengan 26 (contoh: 1, 3, 5, 7, 9, 11, dst).";
    }

    for (let i = 0; i < text.length; i++) {
        let y = text.charCodeAt(i) - 65;
        let decryptedChar = ((a_inv * (y - b)) % 26 + 26) % 26; 
        result += String.fromCharCode(decryptedChar + 65);
    }
    return result;
}