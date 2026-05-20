async function processOrder() {
    // 1. Controllo se il carrello è vuoto prima di procedere
    if (basket.length === 0) return;

    // 2. Generazione del PDF (come prima)
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(225, 29, 72); 
    doc.text("ROUGE E-COMMERCE - RICEVUTA", 105, 20, { align: "center" });
    
    let y = 40;
    let totale = 0;
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);

    basket.forEach((item, i) => {
        const p = parseFloat(item.prezzo) || 0;
        totale += p;
        doc.text(`${i+1}. ${item.nome || item.modello}`, 20, y);
        doc.text(`€ ${p.toLocaleString('it-IT')}`, 180, y, { align: "right" });
        y += 10;
    });

    doc.line(20, y + 5, 190, y + 5);
    doc.setFontSize(16);
    doc.text(`TOTALE: € ${totale.toLocaleString('it-IT')}`, 180, y + 20, { align: "right" });

    // 3. Salvataggio PDF
    doc.save("Ricevuta_RougeShop.pdf");

    // 4. Svuota il carrello localmente
    localStorage.removeItem('basket');

    // 5. REINDIRIZZAMENTO ALLA PAGINA ESTERNA
    // Usiamo un piccolo timeout per essere sicuri che il download inizi
    setTimeout(() => {
        window.location.href = "success.html";
    }, 500);
}