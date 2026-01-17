class CryptoHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header class="bg-gray-800 p-4 text-center text-xl font-bold">
                🔐 CryptoVault
            </header>
        `;
    }
}

customElements.define("crypto-header", CryptoHeader);
