/**
 * Invoice Pro DZ - Main JavaScript
 * Professional Invoice & Quotation Generator for Algerian Businesses
 * 
 * Features:
 * - Invoice and Quotation generation
 * - Local storage persistence
 * - PDF export with jsPDF
 * - Multi-language support (EN, FR, AR)
 * - Multiple currencies (DZD, EUR, USD)
 */

// ===================================
// Translations
// ===================================
const translations = {
    en: {
        invoice: "Invoice",
        quotation: "Quotation",
        history: "History",
        savedDocuments: "Saved Documents",
        companyInfo: "Company Information",
        companyName: "Company Name",
        companyAddress: "Address",
        companyPhone: "Phone",
        companyEmail: "Email",
        companyLogo: "Company Logo",
        uploadLogo: "Upload Logo",
        clientInfo: "Client Information",
        clientName: "Client Name",
        invoiceNumber: "Document Number",
        date: "Date",
        products: "Products/Services",
        addProduct: "Add Product",
        productName: "Product Name",
        quantity: "Quantity",
        unitPrice: "Unit Price",
        total: "Total",
        taxRate: "Tax Rate (%)",
        notes: "Notes",
        subtotal: "Subtotal:",
        tax: "Tax:",
        save: "Save",
        exportPDF: "Export PDF",
        print: "Print",
        clear: "Clear",
        documentHistory: "Document History",
        all: "All",
        invoices: "Invoices",
        quotations: "Quotations",
        footerText: "Generated professionally by Invoice Pro DZ © 2024",
        delete: "Delete",
        edit: "Edit",
        view: "View",
        noSavedDocuments: "No saved documents yet",
        confirmDelete: "Are you sure you want to delete this document?",
        documentSaved: "Document saved successfully!",
        pdfGenerated: "PDF generated successfully!",
        validationError: "Please fill in all required fields"
    },
    fr: {
        invoice: "Facture",
        quotation: "Devis",
        history: "Historique",
        savedDocuments: "Documents Enregistrés",
        companyInfo: "Informations de l'Entreprise",
        companyName: "Nom de l'Entreprise",
        companyAddress: "Adresse",
        companyPhone: "Téléphone",
        companyEmail: "Email",
        companyLogo: "Logo de l'Entreprise",
        uploadLogo: "Télécharger le Logo",
        clientInfo: "Informations du Client",
        clientName: "Nom du Client",
        invoiceNumber: "Numéro de Document",
        date: "Date",
        products: "Produits/Services",
        addProduct: "Ajouter un Produit",
        productName: "Nom du Produit",
        quantity: "Quantité",
        unitPrice: "Prix Unitaire",
        total: "Total",
        taxRate: "Taux de Taxe (%)",
        notes: "Notes",
        subtotal: "Sous-total:",
        tax: "Taxe:",
        save: "Enregistrer",
        exportPDF: "Exporter PDF",
        print: "Imprimer",
        clear: "Effacer",
        documentHistory: "Historique des Documents",
        all: "Tous",
        invoices: "Factures",
        quotations: "Devis",
        footerText: "Généré professionnellement par Invoice Pro DZ © 2024",
        delete: "Supprimer",
        edit: "Modifier",
        view: "Voir",
        noSavedDocuments: "Aucun document enregistré",
        confirmDelete: "Êtes-vous sûr de vouloir supprimer ce document?",
        documentSaved: "Document enregistré avec succès!",
        pdfGenerated: "PDF généré avec succès!",
        validationError: "Veuillez remplir tous les champs obligatoires"
    },
    ar: {
        invoice: "فاتورة",
        quotation: "عرض سعر",
        history: "السجل",
        savedDocuments: "المحفوظات",
        companyInfo: "معلومات الشركة",
        companyName: "اسم الشركة",
        companyAddress: "العنوان",
        companyPhone: "الهاتف",
        companyEmail: "البريد الإلكتروني",
        companyLogo: "شعار الشركة",
        uploadLogo: "رفع الشعار",
        clientInfo: "معلومات العميل",
        clientName: "اسم العميل",
        invoiceNumber: "رقم المستند",
        date: "التاريخ",
        products: "المنتجات/الخدمات",
        addProduct: "إضافة منتج",
        productName: "اسم المنتج",
        quantity: "الكمية",
        unitPrice: "سعر الوحدة",
        total: "المجموع",
        taxRate: "نسبة الضريبة (%)",
        notes: "ملاحظات",
        subtotal: "المجموع الجزئي:",
        tax: "الضريبة:",
        save: "حفظ",
        exportPDF: "تصدير PDF",
        print: "طباعة",
        clear: "مسح",
        documentHistory: "سجل المستندات",
        all: "الكل",
        invoices: "الفواتير",
        quotations: "عروض الأسعار",
        footerText: "تم الإنشاء بشكل احترافي بواسطة Invoice Pro DZ © 2024",
        delete: "حذف",
        edit: "تعديل",
        view: "عرض",
        noSavedDocuments: "لا توجد مستندات محفوظة",
        confirmDelete: "هل أنت متأكد من حذف هذا المستند؟",
        documentSaved: "تم حفظ المستند بنجاح!",
        pdfGenerated: "تم إنشاء PDF بنجاح!",
        validationError: "يرجى ملء جميع الحقول المطلوبة"
    }
};

// ===================================
// Application State
// ===================================
let currentLanguage = 'en';
let currentCurrency = 'DZD';
let currentType = 'invoice';
let productIdCounter = 0;
let savedDocuments = [];

// Currency symbols
const currencySymbols = {
    DZD: 'د.ج',
    EUR: '€',
    USD: '$'
};

// ===================================
// Initialize Application
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load saved documents from localStorage
    loadSavedDocuments();
    
    // Set default date
    document.getElementById('docDate').valueAsDate = new Date();
    
    // Generate document number
    generateDocumentNumber();
    
    // Add first product row
    addProductRow();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update UI
    updateCurrencyDisplay();
    renderSavedList();
    
    // Load sample data
    loadSampleInvoice();
}

// ===================================
// Event Listeners Setup
// ===================================
function setupEventListeners() {
    // Language selector
    document.getElementById('languageSelector').addEventListener('change', (e) => {
        currentLanguage = e.target.value;
        updateLanguage();
    });
    
    // Currency selector
    document.getElementById('currencySelector').addEventListener('change', (e) => {
        currentCurrency = e.target.value;
        updateCurrencyDisplay();
        calculateTotals();
    });
    
    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const view = e.currentTarget.dataset.view;
            switchView(view);
        });
    });
    
    // Type buttons
    document.getElementById('invoiceTypeBtn').addEventListener('click', () => {
        setDocumentType('invoice');
    });
    
    document.getElementById('quotationTypeBtn').addEventListener('click', () => {
        setDocumentType('quotation');
    });
    
    // Add product button
    document.getElementById('addProductBtn').addEventListener('click', addProductRow);
    
    // Save button
    document.getElementById('saveBtn').addEventListener('click', saveDocument);
    
    // PDF button
    document.getElementById('pdfBtn').addEventListener('click', exportToPDF);
    
    // Print button
    document.getElementById('printBtn').addEventListener('click', printDocument);
    
    // Clear button
    document.getElementById('clearBtn').addEventListener('click', clearForm);
    
    // Logo upload
    document.getElementById('companyLogo').addEventListener('change', handleLogoUpload);
    
    // Tax rate change
    document.getElementById('taxRate').addEventListener('input', calculateTotals);
    
    // History filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterHistory(e.currentTarget.dataset.filter);
        });
    });
}

// ===================================
// Language Functions
// ===================================
function updateLanguage() {
    const dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = currentLanguage;
    
    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // Update placeholders
    updatePlaceholders();
}

function updatePlaceholders() {
    const t = translations[currentLanguage];
    
    const inputs = {
        'companyName': currentLanguage === 'ar' ? 'أدخل اسم الشركة' : (currentLanguage === 'fr' ? 'Entrez le nom de l\'entreprise' : 'Enter company name'),
        'companyAddress': currentLanguage === 'ar' ? 'أدخل العنوان' : (currentLanguage === 'fr' ? 'Entrez l\'adresse' : 'Enter address'),
        'companyPhone': currentLanguage === 'ar' ? 'أدخل الهاتف' : (currentLanguage === 'fr' ? 'Entrez le téléphone' : 'Enter phone'),
        'companyEmail': currentLanguage === 'ar' ? 'أدخل البريد الإلكتروني' : (currentLanguage === 'fr' ? 'Entrez l\'email' : 'Enter email'),
        'clientName': currentLanguage === 'ar' ? 'أدخل اسم العميل' : (currentLanguage === 'fr' ? 'Entrez le nom du client' : 'Enter client name'),
        'notes': currentLanguage === 'ar' ? 'ملاحظات إضافية...' : (currentLanguage === 'fr' ? 'Notes supplémentaires...' : 'Additional notes...')
    };
    
    for (const [id, placeholder] of Object.entries(inputs)) {
        const el = document.getElementById(id);
        if (el) el.placeholder = placeholder;
    }
}

// ===================================
// Currency Functions
// ===================================
function updateCurrencyDisplay() {
    const symbol = currencySymbols[currentCurrency];
    document.querySelectorAll('.currency-symbol').forEach(el => {
        el.textContent = symbol;
    });
}

function formatCurrency(amount) {
    return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ===================================
// Document Type Functions
// ===================================
function setDocumentType(type) {
    currentType = type;
    
    // Update buttons
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
    });
    
    // Update navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === type);
    });
    
    // Generate new number for the type
    generateDocumentNumber();
    
    // Show form, hide history
    document.getElementById('documentForm').style.display = 'block';
    document.getElementById('historyView').style.display = 'none';
}

function switchView(view) {
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    
    if (view === 'history') {
        document.getElementById('documentForm').style.display = 'none';
        document.getElementById('historyView').style.display = 'block';
        renderHistory();
    } else {
        document.getElementById('documentForm').style.display = 'block';
        document.getElementById('historyView').style.display = 'none';
        setDocumentType(view);
    }
}

// ===================================
// Document Number Generation
// ===================================
function generateDocumentNumber() {
    const prefix = currentType === 'invoice' ? 'INV' : 'QUO';
    const year = new Date().getFullYear();
    const count = savedDocuments.filter(d => d.type === currentType && d.number.startsWith(`${prefix}-${year}`)).length + 1;
    const number = `${prefix}-${year}-${String(count).padStart(4, '0')}`;
    document.getElementById('docNumber').value = number;
}

// ===================================
// Product Row Functions
// ===================================
function addProductRow(data = null) {
    productIdCounter++;
    const tbody = document.getElementById('productsTableBody');
    const tr = document.createElement('tr');
    tr.id = `product-${productIdCounter}`;
    
    const t = translations[currentLanguage];
    
    tr.innerHTML = `
        <td>
            <input type="text" class="product-name" placeholder="${t.productName}" value="${data ? data.name : ''}">
        </td>
        <td>
            <input type="number" class="product-qty" min="1" value="${data ? data.quantity : '1'}" oninput="calculateRowTotal(this)">
        </td>
        <td>
            <input type="number" class="product-price" min="0" step="0.01" value="${data ? data.price : ''}" oninput="calculateRowTotal(this)">
        </td>
        <td>
            <span class="row-total">${data ? formatCurrency(data.total) : '0.00'}</span>
        </td>
        <td>
            <button class="btn-delete" onclick="deleteProductRow(${productIdCounter})">🗑️</button>
        </td>
    `;
    
    tbody.appendChild(tr);
    
    if (data) {
        calculateTotals();
    }
}

function calculateRowTotal(input) {
    const row = input.closest('tr');
    const qty = parseFloat(row.querySelector('.product-qty').value) || 0;
    const price = parseFloat(row.querySelector('.product-price').value) || 0;
    const total = qty * price;
    
    row.querySelector('.row-total').textContent = formatCurrency(total);
    
    calculateTotals();
}

function deleteProductRow(id) {
    const row = document.getElementById(`product-${id}`);
    if (row && document.querySelectorAll('#productsTableBody tr').length > 1) {
        row.remove();
        calculateTotals();
    } else if (document.querySelectorAll('#productsTableBody tr').length === 1) {
        alert(translations[currentLanguage].validationError);
    }
}

// ===================================
// Totals Calculation
// ===================================
function calculateTotals() {
    let subtotal = 0;
    
    document.querySelectorAll('#productsTableBody tr').forEach(row => {
        const qty = parseFloat(row.querySelector('.product-qty').value) || 0;
        const price = parseFloat(row.querySelector('.product-price').value) || 0;
        subtotal += qty * price;
    });
    
    const taxRate = parseFloat(document.getElementById('taxRate').value) || 0;
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;
    
    document.getElementById('subtotalAmount').textContent = formatCurrency(subtotal);
    document.getElementById('taxAmount').textContent = formatCurrency(tax);
    document.getElementById('grandTotal').textContent = formatCurrency(total);
}

// ===================================
// Logo Upload
// ===================================
function handleLogoUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = document.getElementById('logoPreview');
            img.src = event.target.result;
            img.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// ===================================
// Save Document
// ===================================
function saveDocument() {
    const doc = getDocumentData();
    
    if (!validateDocument(doc)) {
        alert(translations[currentLanguage].validationError);
        return;
    }
    
    // Check if updating existing
    const existingIndex = savedDocuments.findIndex(d => d.number === doc.number);
    
    if (existingIndex >= 0) {
        savedDocuments[existingIndex] = doc;
    } else {
        savedDocuments.unshift(doc);
    }
    
    saveToLocalStorage();
    renderSavedList();
    
    alert(translations[currentLanguage].documentSaved);
    generateDocumentNumber();
}

function getDocumentData() {
    const products = [];
    document.querySelectorAll('#productsTableBody tr').forEach(row => {
        const name = row.querySelector('.product-name').value;
        const quantity = parseFloat(row.querySelector('.product-qty').value) || 0;
        const price = parseFloat(row.querySelector('.product-price').value) || 0;
        const total = quantity * price;
        
        if (name) {
            products.push({ name, quantity, price, total });
        }
    });
    
    const logoEl = document.getElementById('logoPreview');
    const logo = logoEl.style.display !== 'none' ? logoEl.src : null;
    
    return {
        type: currentType,
        number: document.getElementById('docNumber').value,
        date: document.getElementById('docDate').value,
        companyName: document.getElementById('companyName').value,
        companyAddress: document.getElementById('companyAddress').value,
        companyPhone: document.getElementById('companyPhone').value,
        companyEmail: document.getElementById('companyEmail').value,
        logo: logo,
        clientName: document.getElementById('clientName').value,
        products: products,
        taxRate: parseFloat(document.getElementById('taxRate').value) || 0,
        notes: document.getElementById('notes').value,
        subtotal: parseFloat(document.getElementById('subtotalAmount').textContent.replace(/,/g, '')) || 0,
        tax: parseFloat(document.getElementById('taxAmount').textContent.replace(/,/g, '')) || 0,
        total: parseFloat(document.getElementById('grandTotal').textContent.replace(/,/g, '')) || 0,
        currency: currentCurrency,
        savedAt: new Date().toISOString()
    };
}

function validateDocument(doc) {
    return doc.clientName && doc.products.length > 0 && doc.products.some(p => p.name);
}

function saveToLocalStorage() {
    localStorage.setItem('invoiceProDZ_documents', JSON.stringify(savedDocuments));
}

function loadSavedDocuments() {
    const data = localStorage.getItem('invoiceProDZ_documents');
    if (data) {
        savedDocuments = JSON.parse(data);
    }
}

// ===================================
// Render Saved List
// ===================================
function renderSavedList() {
    const container = document.getElementById('savedList');
    const t = translations[currentLanguage];
    
    if (savedDocuments.length === 0) {
        container.innerHTML = `<p style="color: var(--gray-text); font-size: 0.9rem;">${t.noSavedDocuments}</p>`;
        return;
    }
    
    container.innerHTML = savedDocuments.slice(0, 10).map(doc => `
        <div class="saved-item" onclick="loadDocument('${doc.number}')">
            <div class="saved-item-number">${doc.number}</div>
            <div class="saved-item-info">${doc.clientName || t.clientName}</div>
            <div class="saved-item-date">${new Date(doc.date).toLocaleDateString(currentLanguage)}</div>
        </div>
    `).join('');
}

// ===================================
// Load Document
// ===================================
function loadDocument(number) {
    const doc = savedDocuments.find(d => d.number === number);
    if (!doc) return;
    
    // Set type
    setDocumentType(doc.type);
    
    // Fill company info
    document.getElementById('companyName').value = doc.companyName || '';
    document.getElementById('companyAddress').value = doc.companyAddress || '';
    document.getElementById('companyPhone').value = doc.companyPhone || '';
    document.getElementById('companyEmail').value = doc.companyEmail || '';
    
    // Load logo
    const logoImg = document.getElementById('logoPreview');
    if (doc.logo) {
        logoImg.src = doc.logo;
        logoImg.style.display = 'block';
    } else {
        logoImg.style.display = 'none';
    }
    
    // Fill client info
    document.getElementById('docNumber').value = doc.number;
    document.getElementById('docDate').value = doc.date;
    document.getElementById('clientName').value = doc.clientName || '';
    
    // Clear and add products
    document.getElementById('productsTableBody').innerHTML = '';
    productIdCounter = 0;
    doc.products.forEach(product => {
        addProductRow(product);
    });
    
    // Fill totals
    document.getElementById('taxRate').value = doc.taxRate || 19;
    document.getElementById('notes').value = doc.notes || '';
    
    // Set currency
    currentCurrency = doc.currency || 'DZD';
    document.getElementById('currencySelector').value = currentCurrency;
    updateCurrencyDisplay();
    calculateTotals();
    
    // Switch to form view
    switchView('invoice');
}

// ===================================
// Render History
// ===================================
function renderHistory(filter = 'all') {
    const container = document.getElementById('historyList');
    const t = translations[currentLanguage];
    
    let filtered = savedDocuments;
    if (filter !== 'all') {
        filtered = savedDocuments.filter(d => d.type === filter);
    }
    
    if (filtered.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--gray-text); padding: 2rem;">${t.noSavedDocuments}</p>`;
        return;
    }
    
    container.innerHTML = filtered.map(doc => `
        <div class="history-item" onclick="loadDocument('${doc.number}')">
            <div class="history-item-info">
                <h3>${doc.number} - ${doc.type === 'invoice' ? t.invoice : t.quotation}</h3>
                <div class="history-item-details">
                    ${doc.clientName || t.clientName} | ${new Date(doc.date).toLocaleDateString(currentLanguage)} | ${formatCurrency(doc.total)} ${currencySymbols[doc.currency]}
                </div>
            </div>
            <div class="history-item-actions" onclick="event.stopPropagation()">
                <button class="btn btn-primary btn-sm" onclick="loadDocument('${doc.number}')">${t.edit}</button>
                <button class="btn btn-danger btn-sm" onclick="deleteDocument('${doc.number}')">${t.delete}</button>
            </div>
        </div>
    `).join('');
}

function filterHistory(filter) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    renderHistory(filter);
}

function deleteDocument(number) {
    if (confirm(translations[currentLanguage].confirmDelete)) {
        savedDocuments = savedDocuments.filter(d => d.number !== number);
        saveToLocalStorage();
        renderHistory();
        renderSavedList();
    }
}

// ===================================
// Clear Form
// ===================================
function clearForm() {
    if (confirm(translations[currentLanguage].confirmDelete)) {
        document.getElementById('clientName').value = '';
        document.getElementById('productsTableBody').innerHTML = '';
        document.getElementById('notes').value = '';
        document.getElementById('taxRate').value = '19';
        productIdCounter = 0;
        addProductRow();
        calculateTotals();
        generateDocumentNumber();
        
        const logoImg = document.getElementById('logoPreview');
        logoImg.style.display = 'none';
        logoImg.src = '';
        document.getElementById('companyLogo').value = '';
    }
}

// ===================================
// Print Document
// ===================================
function printDocument() {
    const doc = getDocumentData();
    if (!validateDocument(doc)) {
        alert(translations[currentLanguage].validationError);
        return;
    }
    
    const printArea = document.getElementById('printArea');
    printArea.innerHTML = generatePrintHTML(doc);
    window.print();
}

function generatePrintHTML(doc) {
    const t = translations[currentLanguage];
    const title = doc.type === 'invoice' ? t.invoice : t.quotation;
    const symbol = currencySymbols[doc.currency];
    
    let productsHTML = doc.products.map(p => `
        <tr>
            <td>${p.name}</td>
            <td style="text-align: center;">${p.quantity}</td>
            <td style="text-align: right;">${formatCurrency(p.price)}</td>
            <td style="text-align: right;">${formatCurrency(p.total)}</td>
        </tr>
    `).join('');
    
    return `
        <div class="print-document">
            <div class="print-header">
                ${doc.logo ? `<img src="${doc.logo}" class="print-logo">` : ''}
                <div class="print-company">
                    <h1>${doc.companyName}</h1>
                    <p>${doc.companyAddress}</p>
                    <p>${doc.companyPhone} | ${doc.companyEmail}</p>
                </div>
                <div class="print-title">
                    <h2>${title}</h2>
                    <p>#${doc.number}</p>
                    <p>${new Date(doc.date).toLocaleDateString(currentLanguage)}</p>
                </div>
            </div>
            
            <div class="print-client">
                <h3>${t.clientName}:</h3>
                <p>${doc.clientName}</p>
            </div>
            
            <table class="print-table">
                <thead>
                    <tr>
                        <th>${t.productName}</th>
                        <th style="width: 100px; text-align: center;">${t.quantity}</th>
                        <th style="width: 120px; text-align: right;">${t.unitPrice}</th>
                        <th style="width: 120px; text-align: right;">${t.total}</th>
                    </tr>
                </thead>
                <tbody>
                    ${productsHTML}
                </tbody>
            </table>
            
            <div class="print-totals">
                <div class="total-row">
                    <span>${t.subtotal}</span>
                    <span>${formatCurrency(doc.subtotal)} ${symbol}</span>
                </div>
                <div class="total-row">
                    <span>${t.tax} (${doc.taxRate}%)</span>
                    <span>${formatCurrency(doc.tax)} ${symbol}</span>
                </div>
                <div class="total-row grand-total">
                    <span>${t.total}</span>
                    <span>${formatCurrency(doc.total)} ${symbol}</span>
                </div>
            </div>
            
            ${doc.notes ? `
                <div class="print-notes">
                    <h4>${t.notes}:</h4>
                    <p>${doc.notes}</p>
                </div>
            ` : ''}
            
            <div class="print-footer">
                <p>${t.footerText}</p>
            </div>
        </div>
        
        <style>
            .print-document {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                padding: 20px;
                max-width: 800px;
                margin: 0 auto;
            }
            .print-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-bottom: 3px solid #1a5f7a;
                padding-bottom: 20px;
                margin-bottom: 30px;
            }
            .print-logo {
                max-width: 150px;
                max-height: 80px;
            }
            .print-company h1 {
                color: #1a5f7a;
                margin-bottom: 10px;
            }
            .print-company p {
                margin: 5px 0;
                color: #666;
            }
            .print-title {
                text-align: right;
            }
            .print-title h2 {
                color: #1a5f7a;
                margin-bottom: 5px;
            }
            .print-client {
                margin-bottom: 30px;
                background: #f8f9fa;
                padding: 15px;
                border-radius: 8px;
            }
            .print-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 30px;
            }
            .print-table th {
                background: #1a5f7a;
                color: white;
                padding: 12px;
                text-align: left;
            }
            .print-table td {
                padding: 12px;
                border-bottom: 1px solid #dee2e6;
            }
            .print-totals {
                margin-left: auto;
                max-width: 300px;
                background: #f8f9fa;
                padding: 15px;
                border-radius: 8px;
            }
            .print-totals .total-row {
                display: flex;
                justify-content: space-between;
                padding: 8px 0;
                border-bottom: 1px solid #dee2e6;
            }
            .print-totals .grand-total {
                font-size: 1.3em;
                font-weight: bold;
                color: #1a5f7a;
                border-top: 2px solid #1a5f7a;
                margin-top: 10px;
                padding-top: 10px;
            }
            .print-notes {
                margin-top: 30px;
                padding: 15px;
                background: #fff3cd;
                border-radius: 8px;
            }
            .print-footer {
                margin-top: 40px;
                text-align: center;
                color: #666;
                font-size: 0.9em;
                border-top: 1px solid #dee2e6;
                padding-top: 20px;
            }
            @media print {
                body * {
                    visibility: hidden;
                }
                .print-area, .print-area * {
                    visibility: visible;
                }
                .print-area {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                }
            }
        </style>
    `;
}

// ===================================
// Export to PDF
// ===================================
async function exportToPDF() {
    const doc = getDocumentData();
    if (!validateDocument(doc)) {
        alert(translations[currentLanguage].validationError);
        return;
    }
    
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();
    
    const t = translations[currentLanguage];
    const title = doc.type === 'invoice' ? t.invoice : t.quotation;
    const symbol = currencySymbols[doc.currency];
    
    let yPos = 20;
    
    // Header
    pdf.setFillColor(26, 95, 122);
    pdf.rect(0, 0, 210, 40, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(22);
    pdf.text(title.toUpperCase(), 105, 20, { align: 'center' });
    
    pdf.setFontSize(10);
    pdf.text(`# ${doc.number}`, 105, 28, { align: 'center' });
    
    // Company Info
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(14);
    pdf.text(doc.companyName || '', 15, 55);
    
    pdf.setFontSize(10);
    if (doc.companyAddress) pdf.text(doc.companyAddress, 15, 62);
    if (doc.companyPhone) pdf.text(doc.companyPhone, 15, 68);
    if (doc.companyEmail) pdf.text(doc.companyEmail, 15, 74);
    
    // Client Info
    pdf.setFontSize(12);
    pdf.text(`${t.clientName}:`, 120, 55);
    pdf.setFontSize(11);
    pdf.text(doc.clientName || '', 120, 62);
    
    // Date
    pdf.text(`${t.date}: ${new Date(doc.date).toLocaleDateString(currentLanguage)}`, 120, 70);
    
    // Products Table
    yPos = 85;
    pdf.setFillColor(26, 95, 122);
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(10);
    
    pdf.rect(15, yPos - 5, 180, 8, 'F');
    pdf.text(t.productName, 18, yPos);
    pdf.text(t.quantity, 120, yPos);
    pdf.text(t.unitPrice, 150, yPos);
    pdf.text(t.total, 180, yPos, { align: 'right' });
    
    // Product Rows
    pdf.setTextColor(0, 0, 0);
    yPos += 10;
    
    doc.products.forEach((product, index) => {
        if (yPos > 250) {
            pdf.addPage();
            yPos = 20;
        }
        
        pdf.text(product.name.substring(0, 50), 18, yPos);
        pdf.text(String(product.quantity), 120, yPos);
        pdf.text(formatCurrency(product.price), 150, yPos);
        pdf.text(formatCurrency(product.total), 180, yPos, { align: 'right' });
        
        yPos += 8;
    });
    
    // Totals
    yPos += 5;
    pdf.line(15, yPos, 195, yPos);
    yPos += 8;
    
    pdf.text(`${t.subtotal}`, 120, yPos);
    pdf.text(`${formatCurrency(doc.subtotal)} ${symbol}`, 180, yPos, { align: 'right' });
    yPos += 7;
    
    pdf.text(`${t.tax} (${doc.taxRate}%)`, 120, yPos);
    pdf.text(`${formatCurrency(doc.tax)} ${symbol}`, 180, yPos, { align: 'right' });
    yPos += 10;
    
    pdf.setFontSize(14);
    pdf.setFont(undefined, 'bold');
    pdf.text(`${t.total}`, 120, yPos);
    pdf.text(`${formatCurrency(doc.total)} ${symbol}`, 180, yPos, { align: 'right' });
    
    // Notes
    if (doc.notes) {
        yPos += 15;
        pdf.setFontSize(10);
        pdf.setFont(undefined, 'normal');
        pdf.text(`${t.notes}:`, 15, yPos);
        yPos += 7;
        const splitNotes = pdf.splitTextToSize(doc.notes, 180);
        pdf.text(splitNotes, 15, yPos);
    }
    
    // Footer
    pdf.setFontSize(8);
    pdf.setTextColor(100, 100, 100);
    pdf.text(t.footerText, 105, 280, { align: 'center' });
    
    // Save PDF
    const filename = `${doc.number}_${doc.clientName || 'document'}.pdf`;
    pdf.save(filename);
    
    alert(translations[currentLanguage].pdfGenerated);
}

// ===================================
// Sample Invoice Data
// ===================================
function loadSampleInvoice() {
    // Pre-fill company info with Algerian business example
    document.getElementById('companyName').value = 'SARL Algérie Technologies';
    document.getElementById('companyAddress').value = '15 Rue Mohamed Belouizdad, Alger Centre, 16000';
    document.getElementById('companyPhone').value = '+213 21 65 43 21';
    document.getElementById('companyEmail').value = 'contact@algerie-tech.dz';
    
    // Sample client
    document.getElementById('clientName').value = 'EURL Services Numériques';
    
    // Sample products
    document.getElementById('productsTableBody').innerHTML = '';
    productIdCounter = 0;
    
    addProductRow({
        name: 'Développement Site Web E-commerce',
        quantity: 1,
        price: 85000,
        total: 85000
    });
    
    addProductRow({
        name: 'Maintenance Annuelle',
        quantity: 1,
        price: 25000,
        total: 25000
    });
    
    addProductRow({
        name: 'Formation Utilisateurs (jours)',
        quantity: 3,
        price: 15000,
        total: 45000
    });
    
    // Set tax rate (common Algerian VAT is 19%)
    document.getElementById('taxRate').value = '19';
    
    // Sample notes
    document.getElementById('notes').value = 'Paiement à 30 jours. Garantie de 12 mois incluse.';
    
    calculateTotals();
}

// Make functions globally available
window.deleteProductRow = deleteProductRow;
window.loadDocument = loadDocument;
window.deleteDocument = deleteDocument;
