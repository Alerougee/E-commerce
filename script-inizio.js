// 1. GESTIONE DOWNLOAD FILE ESTERNO
document.getElementById('btnDownload').addEventListener('click', function() {
    var fileName = document.getElementById('csvSelector').value;
    var link = document.createElement('a');
    
    link.href = './' + fileName; 
    link.download = fileName;
    
    // Esegue il download senza feedback visivi sul pulsante
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// 2. LOGICA DRAG & DROP
var dropZone = document.getElementById('dropZone');
var fileInput = document.getElementById('csvFile');
var fileNameDisplay = document.getElementById('fileName');

var preventEvents = ['dragenter', 'dragover', 'dragleave', 'drop'];
for (var i = 0; i < preventEvents.length; i++) {
    dropZone.addEventListener(preventEvents[i], function(e) {
        e.preventDefault();
        e.stopPropagation();
    }, false);
}

var dragOverEvents = ['dragenter', 'dragover'];
for (var j = 0; j < dragOverEvents.length; j++) {
    dropZone.addEventListener(dragOverEvents[j], function() {
        dropZone.classList.add('drag-over');
    }, false);
}

var dragLeaveEvents = ['dragleave', 'drop'];
for (var k = 0; k < dragLeaveEvents.length; k++) {
    dropZone.addEventListener(dragLeaveEvents[k], function() {
        dropZone.classList.remove('drag-over');
    }, false);
}

dropZone.addEventListener('drop', function(e) {
    var files = e.dataTransfer.files;
    fileInput.files = files; 
    handleFiles(files);
});

fileInput.addEventListener('change', function(e) {
    handleFiles(e.target.files);
});

function handleFiles(files) {
    if (files.length > 0) {
        fileNameDisplay.innerHTML = "📌 <strong>" + files[0].name + "</strong> pronto per l'invio!";
        dropZone.style.borderColor = "var(--rouge)";
    }
}

// 3. ATTIVAZIONE
document.getElementById('btnActivate').addEventListener('click', function() {
    if (!fileInput.files[0]) {
        return alert("Trascina o seleziona il file CSV!");
    }

    var btn = document.getElementById('btnActivate');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Configurazione...';

    Papa.parse(fileInput.files[0], {
        header: true,
        skipEmptyLines: true,
        complete: function(results) {
            localStorage.setItem('universal_catalog', JSON.stringify(results.data));
            localStorage.removeItem('basket'); 
            setTimeout(function() { 
                window.location.href = 'index.html'; 
            }, 1000);
        }
    });
});