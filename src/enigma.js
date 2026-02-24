function enigmaProcess(text, key) {
    text = text.toUpperCase().replace(/[^A-Z]/g, "");
    key = key.toUpperCase().replace(/[^A-Z]/g, "");
    
    if (key.length !== 3) {
        return "ERROR: Kunci Enigma harus tepat 3 huruf untuk posisi awal rotor (Misal: 'ABC').";
    }

    const rotors = [
        "EKMFLGDQVZNTOWYHXUSPAIBRCJ", 
        "AJDKSIRUXBLHWTMCQGZNPYFVOE", 
        "BDFHJLCPRTXVZNYEIWGAKMUSQO"  
    ];
    const reflector = "YRUHQSLDPXNGOKMIEBFZCWVJAT";
    
    let pos = [key.charCodeAt(0) - 65, key.charCodeAt(1) - 65, key.charCodeAt(2) - 65];
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let c = text.charCodeAt(i) - 65;

        pos[2] = (pos[2] + 1) % 26;
        if (pos[2] === 0) {
            pos[1] = (pos[1] + 1) % 26;
            if (pos[1] === 0) {
                pos[0] = (pos[0] + 1) % 26;
            }
        }

        for (let r = 2; r >= 0; r--) {
            let shift = (c + pos[r]) % 26;
            c = (rotors[r].charCodeAt(shift) - 65 - pos[r] + 26) % 26;
        }

        c = reflector.charCodeAt(c) - 65;

        for (let r = 0; r <= 2; r++) {
            let shift = (c + pos[r]) % 26;
            let targetChar = String.fromCharCode(shift + 65);
            c = (rotors[r].indexOf(targetChar) - pos[r] + 26) % 26;
        }

        result += String.fromCharCode(c + 65);
    }
    return result;
}

function enigmaEncrypt(text, key) { return enigmaProcess(text, key); }
function enigmaDecrypt(text, key) { return enigmaProcess(text, key); }