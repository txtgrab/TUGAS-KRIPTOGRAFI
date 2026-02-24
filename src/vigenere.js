function vigenereEncrypt(text, key) {
    let result = "";
    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    
    if (key.length === 0) return text;

    for (let i = 0, j = 0; i < text.length; i++) {
        let p = text.charCodeAt(i) - 65;
        let k = key.charCodeAt(j % key.length) - 65;
        let c = (p + k) % 26;
        
        result += String.fromCharCode(c + 65);
        j++;
    }
    return result;
}

function vigenereDecrypt(text, key) {
    let result = "";
    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    
    if (key.length === 0) return text;

    for (let i = 0, j = 0; i < text.length; i++) {
        let c = text.charCodeAt(i) - 65;
        let k = key.charCodeAt(j % key.length) - 65;
        let p = (c - k + 26) % 26;
        
        result += String.fromCharCode(p + 65);
        j++;
    }
    return result;
}