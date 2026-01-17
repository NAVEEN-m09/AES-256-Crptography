class CryptoFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="bg-gray-800 p-4 text-center text-sm mt-10">
                © 2026 CryptoVault | AES-256 Encryption
            </footer>
        `;
    }
}

customElements.define("crypto-footer", CryptoFooter);
