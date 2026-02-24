function generatePlayfairMatrix(key) {
    let matrix = [];
    let alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
    key = key.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");

    let keyString = "";
    for (let char of key) {
        if (!keyString.includes(char)) keyString += char;
    }
    for (let char of alphabet) {
        if (!keyString.includes(char)) keyString += char;
    }

    for (let i = 0; i < 25; i += 5) {
        matrix.push(keyString.slice(i, i + 5).split(''));
    }
    return matrix;
}

function formatPlayfairText(text) {
    text = text.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
    let result = "";
    for (let i = 0; i < text.length; i++) {
        result += text[i];
        if (i < text.length - 1 && text[i] === text[i + 1] && result.length % 2 !== 0) {
            result += "X"; 
        }
    }
    if (result.length % 2 !== 0) result += "X";
    return result;
}

function findPosition(matrix, char) {
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
            if (matrix[r][c] === char) return { r, c };
        }
    }
    return null;
}

function playfairProcess(text, key, mode) {
    let matrix = generatePlayfairMatrix(key);
    let formattedText = mode === "enkripsi" ? formatPlayfairText(text) : text.toUpperCase().replace(/[^A-Z]/g, "");
    let result = "";

    for (let i = 0; i < formattedText.length; i += 2) {
        let char1 = formattedText[i];
        let char2 = formattedText[i + 1];
        
        let pos1 = findPosition(matrix, char1);
        let pos2 = findPosition(matrix, char2);

        if (!pos1 || !pos2) continue;

        let shift = mode === "enkripsi" ? 1 : 4; 

        if (pos1.r === pos2.r) {
            result += matrix[pos1.r][(pos1.c + shift) % 5];
            result += matrix[pos2.r][(pos2.c + shift) % 5];
        } else if (pos1.c === pos2.c) {
            result += matrix[(pos1.r + shift) % 5][pos1.c];
            result += matrix[(pos2.r + shift) % 5][pos2.c];
        } else {
            result += matrix[pos1.r][pos2.c];
            result += matrix[pos2.r][pos1.c];
        }
    }
    return result;
}

function playfairEncrypt(text, key) { 
    return playfairProcess(text, key, "enkripsi"); 
}

function playfairDecrypt(text, key) { 
    return playfairProcess(text, key, "dekripsi"); 
}