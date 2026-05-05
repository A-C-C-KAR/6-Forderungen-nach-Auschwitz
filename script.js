document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.getElementById('download-pdf-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', generatePDF);
    }
});

function generatePDF() {
    // Populate the print layout with textarea values
    const printContainer = document.getElementById('print-demands-container');
    printContainer.innerHTML = ''; // Clear previous

    for (let i = 1; i <= 6; i++) {
        const textareaValue = document.getElementById(`demand-${i}`).value;
        // Even if empty, we can show it, or we could add placeholder if we wanted to

        const demandDiv = document.createElement('div');
        demandDiv.className = 'print-demand';

        const heading = document.createElement('h3');
        heading.innerText = `Forderung ${i}`;

        const textPara = document.createElement('p');
        textPara.innerText = textareaValue.trim() !== '' ? textareaValue : '(keine Eingabe)';

        demandDiv.appendChild(heading);
        demandDiv.appendChild(textPara);

        printContainer.appendChild(demandDiv);
    }

    // Temporarily show the print layout for html2pdf
    const printLayout = document.getElementById('print-layout');
    printLayout.style.display = 'block';

    // PDF generation options
    const opt = {
        margin:       15, // 15mm margin
        filename:     '6-Forderungen-Adorno.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // Generate the PDF
    html2pdf().set(opt).from(printLayout).save().then(() => {
        // Hide it again after generation
        printLayout.style.display = 'none';
    });
}
