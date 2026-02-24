function modInverseMatrix(det, m) {
    det = ((det % m) + m) % m;
    for (let i = 1; i < m; i++) {
        if ((det * i) % m === 1) return i;
    }
    return -1;
}

function getMatrixFromKey(key) {
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    if (key.length !== 4) return null;
    return [
        [key.charCodeAt(0) - 65, key.charCodeAt(1) - 65],
        [key.charCodeAt(2) - 65, key.charCodeAt(3) - 65]
    ];
}

function hillEncrypt(text, key) {
    let k = getMatrixFromKey(key);
    if (!k) return "ERROR: Kunci Hill Cipher harus tepat 4 huruf (misal: 'HELP').";

    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    if (text.length % 2 !== 0) text += "X"; 

    let result = "";
    for (let i = 0; i < text.length; i += 2) {
        let p1 = text.charCodeAt(i) - 65;
        let p2 = text.charCodeAt(i + 1) - 65;

        let c1 = (k[0][0] * p1 + k[0][1] * p2) % 26;
        let c2 = (k[1][0] * p1 + k[1][1] * p2) % 26;

        result += String.fromCharCode(c1 + 65) + String.fromCharCode(c2 + 65);
    }
    return result;
}

function hillDecrypt(text, key) {
    let k = getMatrixFromKey(key);
    if (!k) return "ERROR: Kunci Hill Cipher harus tepat 4 huruf (misal: 'HELP').";

    let det = (k[0][0] * k[1][1] - k[0][1] * k[1][0]) % 26;
    let detInv = modInverseMatrix(det, 26);

    if (detInv === -1) {
        return "ERROR: Kunci ini tidak valid karena determinannya tidak punya invers modulo 26. Coba kata lain, contoh yang valid: 'HELP' atau 'DDCF'.";
    }

    let invK = [
        [(k[1][1] * detInv) % 26, (-k[0][1] * detInv) % 26],
        [(-k[1][0] * detInv) % 26, (k[0][0] * detInv) % 26]
    ];

    for(let r=0; r<2; r++){
        for(let c=0; c<2; c++){
            invK[r][c] = ((invK[r][c] % 26) + 26) % 26;
        }
    }

    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    let result = "";
    for (let i = 0; i < text.length; i += 2) {
        let c1 = text.charCodeAt(i) - 65;
        let c2 = text.charCodeAt(i + 1) - 65;

        let p1 = (invK[0][0] * c1 + invK[0][1] * c2) % 26;
        let p2 = (invK[1][0] * c1 + invK[1][1] * c2) % 26;

        result += String.fromCharCode(p1 + 65) + String.fromCharCode(p2 + 65);
    }
    return result;
}