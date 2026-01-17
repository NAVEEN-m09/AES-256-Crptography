function encryptText() {
    const key = document.getElementById("encryptKey").value;
    const text = document.getElementById("encryptText").value;

    if (!key || !text) {
        alert("Key and text required!");
        return;
    }

    const encrypted = CryptoJS.AES.encrypt(text, key).toString();
    document.getElementById("resultText").value = encrypted;
}

function decryptText() {
    const key = document.getElementById("decryptKey").value;
    const text = document.getElementById("decryptText").value;

    if (!key || !text) {
        alert("Key and text required!");
        return;
    }

    const decrypted = CryptoJS.AES.decrypt(text, key);
    document.getElementById("resultText").value =
        decrypted.toString(CryptoJS.enc.Utf8) || "Wrong Key!";
}
