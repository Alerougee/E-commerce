document.addEventListener('DOMContentLoaded', function () {
    var products = JSON.parse(localStorage.getItem('universal_catalog')) || [];
    var grid = document.getElementById('productGrid');
    var cartCount = document.getElementById('cartCount');
    var basket = JSON.parse(localStorage.getItem('basket')) || [];

    function render() {
        if (!grid) return;
        grid.innerHTML = "";

        if (products.length === 0) {
            grid.innerHTML = "<div style='grid-column:1/-1; text-align:center;'><h2>Nessun dato caricato.</h2><p>Usa la pagina di setup per caricare il CSV.</p></div>";
            return;
        }

        for (var index = 0; index < products.length; index++) {
            var p = products[index];
            var titolo = p.nome || p.modello || "Prodotto";

            var card = document.createElement('div');
            card.className = 'card';

            card.innerHTML =
                "<div class='card-img'>" +
                    "<img src='" + p.immagine + "' onerror=\"this.src='https://placehold.co/400?text=Immagine+Mancante'\">" +
                "</div>" +
                "<h3>" + titolo + "</h3>" +
                "<div class='card-price'>€ " + p.prezzo + "</div>" +
                "<button class='btn-add' onclick='addToCart(" + index + ")'>Aggiungi al carrello</button>" +
                "<button class='btn-details' onclick='openModal(" + index + ")'>Dettagli Prodotto</button>";

            grid.appendChild(card);
        }

        updateCount();
    }

    window.addToCart = function (index) {
        basket.push(products[index]);
        localStorage.setItem('basket', JSON.stringify(basket));
        updateCount();
    };

    function updateCount() {
        if (cartCount) cartCount.innerText = basket.length;
    }

    window.openModal = function (index) {
        var p = products[index];
        var modalBody = document.getElementById('modalBody');

        modalBody.innerHTML =
            "<img src='" + p.immagine + "' style='width:100%; max-height:200px; object-fit:contain; margin-bottom:15px;'>" +
            "<h2>" + (p.nome || p.modello) + "</h2>" +
            "<div style='font-size:1.6rem; color:var(--rouge); font-weight:800; margin-bottom:15px;'>€ " + p.prezzo + "</div>" +
            "<div style='text-align:left; background:#f8fafc; padding:15px; border-radius:15px; font-size:0.9rem;'>" +
                "<p><strong>Descrizione:</strong><br>" + (p.specifiche || p.descrizione || 'N/D') + "</p>" +
                "<p><strong>Incluso:</strong><br>" + (p.componenti || 'Standard') + "</p>" +
            "</div>" +
            "<button class='btn-add' style='margin-top:20px;' onclick='addToCart(" + index + ")'>Acquista Ora</button>";

        document.getElementById('productModal').style.display = "block";
    };

    document.getElementById('closeModal').onclick = function () {
        document.getElementById('productModal').style.display = "none";
    };

    window.onclick = function (e) {
        if (e.target.id === 'productModal') {
            document.getElementById('productModal').style.display = "none";
        }
    };

    render();
});