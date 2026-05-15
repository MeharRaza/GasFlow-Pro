/**
 * GasFlow Pro - LPG Gas Station & Shop Management System
 * Enhanced Version with All Fixes
 */

'use strict';

const CONFIG = {
    STORAGE_KEYS: {
        GAS_TYPES: 'gasflow_gas_types',
        PRODUCTS: 'gasflow_products',
        TRANSACTIONS: 'gasflow_transactions',
        SETTINGS: 'gasflow_settings'
    },
    ITEMS_PER_PAGE: 10,
    CURRENCY: 'Rs.',
    UNIT: 'KG'
};

const DEFAULT_GAS_TYPES = [
    { id: 'lpg', name: 'LPG', nameUr: 'ایل پی جی', stock: 500, price: 250, threshold: 100, color: '#3b82f6' },
    { id: 'oxygen', name: 'Oxygen', nameUr: 'آکسیجن', stock: 200, price: 180, threshold: 50, color: '#10b981' },
    { id: 'nitrogen', name: 'Nitrogen', nameUr: 'نائٹروجن', stock: 150, price: 150, threshold: 40, color: '#8b5cf6' }
];

const DEFAULT_PRODUCTS = [
    { id: 'p1', name: 'Gas Cylinder 5KG', nameUr: 'گیس سلنڈر 5 کلو', stock: 20, price: 1500, category: 'cylinders' },
    { id: 'p2', name: 'Gas Cylinder 10KG', nameUr: 'گیس سلنڈر 10 کلو', stock: 15, price: 2800, category: 'cylinders' },
    { id: 'p3', name: 'Gas Regulator', nameUr: 'گیس ریگولیٹر', stock: 30, price: 450, category: 'accessories' },
    { id: 'p4', name: 'Gas Pipe (1m)', nameUr: 'گیس پائپ', stock: 50, price: 150, category: 'accessories' }
];

const i18n = {
    en: {
        dashboard: 'Dashboard', gasStation: 'Gas Station', shop: 'Shop', inventory: 'Inventory',
        transactions: 'Transactions', settings: 'Settings', loading: 'Loading...', search: 'Search...',
        cancel: 'Cancel', confirm: 'Confirm', save: 'Save', delete: 'Delete', edit: 'Edit', add: 'Add',
        totalRevenue: 'Total Revenue', todaySales: 'Today\'s Sales', totalStock: 'Total Stock',
        todayCustomers: 'Today\'s Customers', salesByGasType: 'Sales by Gas Type', weeklyRevenue: 'Weekly Revenue',
        stockLevels: 'Stock Levels (KG)', alerts: 'Alerts', recentTransactions: 'Recent Transactions',
        gasTypes: 'Gas Types', addGasType: 'Add Gas Type', recordSale: 'Record Sale', refillStock: 'Refill Stock',
        recentSales: 'Recent Sales', products: 'Products', addProduct: 'Add Product', available: 'Available',
        recentShopSales: 'Recent Shop Sales', gasInventory: 'Gas Inventory', shopInventory: 'Shop Inventory',
        totalGasStock: 'Total Gas Stock', totalProducts: 'Total Products', lowStockItems: 'Low Stock Items',
        addStock: 'Add Stock', from: 'From', to: 'To', type: 'Type', applyFilters: 'Apply',
        clearFilters: 'Clear', exportCSV: 'Export CSV', totalGasSold: 'Total Gas Sold',
        totalTransactions: 'Total Transactions', transactionLog: 'Transaction Log',
        themeSettings: 'Theme Settings', languageSettings: 'Language Settings', userRole: 'User Role',
        dataManagement: 'Data Management', light: 'Light', dark: 'Dark', neon: 'Neon',
        admin: 'Admin', manager: 'Manager', staff: 'Staff', adminDesc: 'Full access',
        managerDesc: 'Limited edit', staffDesc: 'View only', exportAllData: 'Export All Data',
        importData: 'Import Data', resetAllData: 'Reset All Data', id: 'ID', gasType: 'Gas Type',
        quantity: 'Quantity (KG)', pricePerKg: 'Price/KG', total: 'Total', customer: 'Customer',
        date: 'Date', product: 'Product', price: 'Price', category: 'Category', currentStock: 'Current Stock',
        minThreshold: 'Min Threshold', status: 'Status', actions: 'Actions', item: 'Item', amount: 'Amount',
        gasSale: 'Gas Sale', shopSale: 'Shop Sale', refill: 'Refill', all: 'All', gas_sale: 'Gas Sale',
        shop_sale: 'Shop Sale', inStock: 'In Stock', lowStock: 'Low Stock', outOfStock: 'Out of Stock',
        enterQuantity: 'Enter Quantity', enterCustomerName: 'Customer Name (Optional)',
        selectGasType: 'Select Gas Type', selectProduct: 'Select Product', gasName: 'Gas Name',
        pricePerKgLabel: 'Price per KG', initialStock: 'Initial Stock', thresholdLabel: 'Low Stock Threshold',
        productName: 'Product Name', productCategory: 'Category', productPrice: 'Price',
        productStock: 'Stock', cylinders: 'Cylinders', accessories: 'Accessories', other: 'Other',
        confirmDelete: 'Are you sure you want to delete?', confirmReset: 'Reset all data? This cannot be undone.',
        success: 'Success', error: 'Error', saleRecorded: 'Sale recorded successfully',
        stockRefilled: 'Stock refilled successfully', itemAdded: 'Item added successfully',
        itemUpdated: 'Item updated successfully', itemDeleted: 'Item deleted successfully',
        dataExported: 'Data exported successfully', dataImported: 'Data imported successfully',
        dataReset: 'All data has been reset', insufficientStock: 'Insufficient stock',
        invalidData: 'Invalid data provided', systemReady: 'System ready', lowStockAlert: 'Low stock alert',
        colorLabel: 'Color', urduName: 'Urdu Name', purchaseRate: 'Purchase Rate', perKg: 'per KG',
        enterPurchaseRate: 'Enter purchase rate', supplier: 'Supplier', enterSupplierName: 'Supplier name (optional)',
        totalPurchaseCost: 'Total Purchase Cost', purchaseCost: 'Purchase Cost',
        recentPurchases: 'Recent Purchases (Refills)', paymentStatus: 'Payment Status',
        paid: 'Paid', unpaid: 'Unpaid', partial: 'Partial', receivedAmount: 'Received Amount',
        pendingAmount: 'Pending Amount', markAsPaid: 'Mark as Paid', paymentReceived: 'Payment received',
        totalPending: 'Total Pending', selectPaymentStatus: 'Select Payment Status',
        printReceipt: 'Print Receipt', receipt: 'Receipt', receiptNo: 'Receipt No',
        thankYou: 'Thank you for your business!', subtotal: 'Subtotal', 
        businessName: 'GasFlow Pro', businessTagline: 'LPG Gas Station & Shop',
        phone: 'Phone', address: 'Address', dateTime: 'Date/Time', cashier: 'Cashier',
        unitPrice: 'Unit Price', paymentMethod: 'Payment', cash: 'Cash', credit: 'Credit'
    },
    ur: {
        dashboard: 'ڈیش بورڈ', gasStation: 'گیس اسٹیشن', shop: 'دکان', inventory: 'انوینٹری',
        transactions: 'لین دین', settings: 'ترتیبات', loading: 'لوڈ ہو رہا ہے...', search: 'تلاش کریں...',
        cancel: 'منسوخ', confirm: 'تصدیق', save: 'محفوظ کریں', delete: 'حذف کریں', edit: 'ترمیم', add: 'شامل کریں',
        totalRevenue: 'کل آمدنی', todaySales: 'آج کی فروخت', totalStock: 'کل ذخیرہ', available: 'دستیاب',
        todayCustomers: 'آج کے گاہک', salesByGasType: 'گیس کی قسم کے مطابق فروخت', weeklyRevenue: 'ہفتہ وار آمدنی',
        stockLevels: 'ذخیرہ کی سطح (کلوگرام)', alerts: 'انتباہات', recentTransactions: 'حالیہ لین دین',
        gasTypes: 'گیس کی اقسام', addGasType: 'گیس کی قسم شامل کریں', recordSale: 'فروخت ریکارڈ کریں',
        refillStock: 'ذخیرہ بھریں', recentSales: 'حالیہ فروخت', products: 'مصنوعات',
        addProduct: 'مصنوعات شامل کریں', recentShopSales: 'حالیہ دکان کی فروخت',
        gasInventory: 'گیس انوینٹری', shopInventory: 'دکان انوینٹری',
        totalGasStock: 'کل گیس ذخیرہ', totalProducts: 'کل مصنوعات', lowStockItems: 'کم ذخیرہ آئٹمز',
        addStock: 'ذخیرہ شامل کریں', from: 'سے', to: 'تک', type: 'قسم', applyFilters: 'لاگو کریں',
        clearFilters: 'صاف کریں', exportCSV: 'CSV برآمد کریں', totalGasSold: 'کل گیس فروخت',
        totalTransactions: 'کل لین دین', transactionLog: 'لین دین لاگ',
        themeSettings: 'تھیم کی ترتیبات', languageSettings: 'زبان کی ترتیبات', userRole: 'صارف کا کردار',
        dataManagement: 'ڈیٹا مینجمنٹ', light: 'ہلکا', dark: 'گہرا', neon: 'نیون',
        admin: 'ایڈمن', manager: 'مینیجر', staff: 'عملہ', adminDesc: 'مکمل رسائی',
        managerDesc: 'محدود ترمیم', staffDesc: 'صرف دیکھیں', exportAllData: 'تمام ڈیٹا برآمد کریں',
        importData: 'ڈیٹا درآمد کریں', resetAllData: 'تمام ڈیٹا ری سیٹ کریں', id: 'آئی ڈی',
        gasType: 'گیس کی قسم', quantity: 'مقدار (کلوگرام)', pricePerKg: 'قیمت/کلو', total: 'کل',
        customer: 'گاہک', date: 'تاریخ', product: 'مصنوعات', price: 'قیمت', category: 'زمرہ',
        currentStock: 'موجودہ ذخیرہ', minThreshold: 'کم از کم حد', status: 'حیثیت', actions: 'اعمال',
        item: 'آئٹم', amount: 'رقم', gasSale: 'گیس فروخت', shopSale: 'دکان فروخت', refill: 'ری فل', all: 'سب',
        gas_sale: 'گیس فروخت', shop_sale: 'دکان فروخت',
        inStock: 'ذخیرے میں', lowStock: 'کم ذخیرہ', outOfStock: 'ذخیرہ ختم',
        enterQuantity: 'مقدار درج کریں', enterCustomerName: 'گاہک کا نام (اختیاری)',
        selectGasType: 'گیس کی قسم منتخب کریں', selectProduct: 'مصنوعات منتخب کریں',
        gasName: 'گیس کا نام', pricePerKgLabel: 'فی کلو قیمت', initialStock: 'ابتدائی ذخیرہ',
        thresholdLabel: 'کم ذخیرہ کی حد', productName: 'مصنوعات کا نام', productCategory: 'زمرہ',
        productPrice: 'قیمت', productStock: 'ذخیرہ', cylinders: 'سلنڈرز', accessories: 'لوازمات', other: 'دیگر',
        confirmDelete: 'کیا آپ واقعی حذف کرنا چاہتے ہیں؟', confirmReset: 'تمام ڈیٹا ری سیٹ کریں؟',
        success: 'کامیابی', error: 'خرابی', saleRecorded: 'فروخت کامیابی سے ریکارڈ ہو گئی',
        stockRefilled: 'ذخیرہ کامیابی سے بھر گیا', itemAdded: 'آئٹم کامیابی سے شامل ہو گیا',
        itemUpdated: 'آئٹم کامیابی سے اپڈیٹ ہو گیا', itemDeleted: 'آئٹم کامیابی سے حذف ہو گیا',
        dataExported: 'ڈیٹا کامیابی سے برآمد ہو گیا', dataImported: 'ڈیٹا کامیابی سے درآمد ہو گیا',
        dataReset: 'تمام ڈیٹا ری سیٹ ہو گیا', insufficientStock: 'ناکافی ذخیرہ', invalidData: 'غلط ڈیٹا',
        systemReady: 'سسٹم تیار ہے', lowStockAlert: 'کم ذخیرہ کا انتباہ',
        colorLabel: 'رنگ', urduName: 'اردو نام', purchaseRate: 'خریداری کی شرح', perKg: 'فی کلو',
        enterPurchaseRate: 'خریداری کی شرح درج کریں', supplier: 'سپلائر', enterSupplierName: 'سپلائر کا نام (اختیاری)',
        totalPurchaseCost: 'کل خریداری کی لاگت', purchaseCost: 'خریداری کی لاگت',
        recentPurchases: 'حالیہ خریداری (ری فل)', paymentStatus: 'ادائیگی کی حیثیت',
        paid: 'ادا شدہ', unpaid: 'غیر ادا شدہ', partial: 'جزوی', receivedAmount: 'وصول شدہ رقم',
        pendingAmount: 'باقی رقم', markAsPaid: 'ادا شدہ کریں', paymentReceived: 'ادائیگی موصول ہوئی',
        totalPending: 'کل باقی', selectPaymentStatus: 'ادائیگی کی حیثیت منتخب کریں',
        printReceipt: 'رسید پرنٹ کریں', receipt: 'رسید', receiptNo: 'رسید نمبر',
        thankYou: 'آپ کے کاروبار کا شکریہ!', subtotal: 'ذیلی کل',
        businessName: 'گیس فلو پرو', businessTagline: 'ایل پی جی گیس اسٹیشن اور دکان',
        phone: 'فون', address: 'پتہ', dateTime: 'تاریخ/وقت', cashier: 'کیشیئر',
        unitPrice: 'یونٹ قیمت', paymentMethod: 'ادائیگی', cash: 'نقد', credit: 'ادھار'
    }
};

const State = {
    gasTypes: [], products: [], transactions: [],
    settings: { theme: 'dark', language: 'en', role: 'admin' },
    currentPage: 'dashboard', transactionPage: 1, filteredTransactions: []
};

const Utils = {
    generateId: () => Date.now().toString(36) + Math.random().toString(36).substr(2),
    formatCurrency: (amount) => `${CONFIG.CURRENCY} ${new Intl.NumberFormat().format(amount)}`,
    formatNumber: (num) => new Intl.NumberFormat().format(num),
    formatDate: (date) => new Intl.DateTimeFormat(State.settings.language === 'ur' ? 'ur-PK' : 'en-US', {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    }).format(new Date(date)),
    t: (key) => i18n[State.settings.language]?.[key] || i18n.en[key] || key,
    escapeHtml: (text) => { const div = document.createElement('div'); div.textContent = text; return div.innerHTML; },
    debounce: (func, wait) => { let timeout; return (...args) => { clearTimeout(timeout); timeout = setTimeout(() => func(...args), wait); }; },
    getName: (item) => State.settings.language === 'ur' && item.nameUr ? item.nameUr : item.name
};

const Storage = {
    save: (key, data) => { try { localStorage.setItem(key, JSON.stringify(data)); return true; } catch (e) { return false; } },
    load: (key, defaultValue = null) => { try { const data = localStorage.getItem(key); return data ? JSON.parse(data) : defaultValue; } catch (e) { return defaultValue; } },
    loadState: () => {
        State.gasTypes = Storage.load(CONFIG.STORAGE_KEYS.GAS_TYPES, JSON.parse(JSON.stringify(DEFAULT_GAS_TYPES)));
        State.products = Storage.load(CONFIG.STORAGE_KEYS.PRODUCTS, JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)));
        State.transactions = Storage.load(CONFIG.STORAGE_KEYS.TRANSACTIONS, []);
        const savedSettings = Storage.load(CONFIG.STORAGE_KEYS.SETTINGS, null);
        if (savedSettings) State.settings = { ...State.settings, ...savedSettings };
    },
    saveState: () => {
        Storage.save(CONFIG.STORAGE_KEYS.GAS_TYPES, State.gasTypes);
        Storage.save(CONFIG.STORAGE_KEYS.PRODUCTS, State.products);
        Storage.save(CONFIG.STORAGE_KEYS.TRANSACTIONS, State.transactions);
        Storage.save(CONFIG.STORAGE_KEYS.SETTINGS, State.settings);
    },
    exportData: () => ({ gasTypes: State.gasTypes, products: State.products, transactions: State.transactions, settings: State.settings, exportDate: new Date().toISOString() }),
    importData: (data) => {
        if (data.gasTypes) State.gasTypes = data.gasTypes;
        if (data.products) State.products = data.products;
        if (data.transactions) State.transactions = data.transactions;
        if (data.settings) State.settings = { ...State.settings, ...data.settings };
        Storage.saveState(); return true;
    },
    resetData: () => {
        State.gasTypes = JSON.parse(JSON.stringify(DEFAULT_GAS_TYPES));
        State.products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
        State.transactions = [];
        Storage.saveState();
    }
};

const RBAC = {
    permissions: { admin: ['view', 'create', 'edit', 'delete', 'settings', 'export', 'import', 'reset'], manager: ['view', 'create', 'edit', 'export'], staff: ['view'] },
    hasPermission: (action) => RBAC.permissions[State.settings.role]?.includes(action) || false,
    updateUI: () => {
        document.querySelectorAll('[data-requires-role]').forEach(el => {
            const requiredRole = el.dataset.requiresRole;
            let hasAccess = false;
            if (State.settings.role === 'admin') hasAccess = true;
            else if (State.settings.role === 'manager' && (requiredRole === 'manager' || requiredRole === 'staff')) hasAccess = true;
            else if (State.settings.role === 'staff' && requiredRole === 'staff') hasAccess = true;
            el.disabled = !hasAccess;
            el.classList.toggle('opacity-50', !hasAccess);
        });
        const roleEl = document.getElementById('current-role');
        if (roleEl) roleEl.textContent = Utils.t(State.settings.role);
    }
};

const Toast = {
    container: null,
    init: () => { Toast.container = document.getElementById('toast-container'); },
    show: (type, message) => {
        const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><div class="toast-content"><div class="toast-message">${Utils.escapeHtml(message)}</div></div><button class="toast-close">&times;</button>`;
        toast.querySelector('.toast-close').addEventListener('click', () => Toast.remove(toast));
        Toast.container.appendChild(toast);
        setTimeout(() => Toast.remove(toast), 4000);
    },
    remove: (toast) => { if (!toast?.parentNode) return; toast.classList.add('removing'); setTimeout(() => toast.remove(), 300); }
};

const Modal = {
    overlay: null, modal: null, confirmOverlay: null, confirmCallback: null,
    init: () => {
        Modal.overlay = document.getElementById('modal-overlay');
        Modal.modal = document.getElementById('modal');
        Modal.confirmOverlay = document.getElementById('confirm-overlay');
        Modal.overlay?.addEventListener('click', (e) => { if (e.target === Modal.overlay) Modal.close(); });
        document.getElementById('modal-close')?.addEventListener('click', () => Modal.close());
        document.getElementById('modal-cancel')?.addEventListener('click', () => Modal.close());
        document.getElementById('confirm-no')?.addEventListener('click', () => Modal.closeConfirm(false));
        document.getElementById('confirm-yes')?.addEventListener('click', () => Modal.closeConfirm(true));
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { Modal.confirmOverlay?.classList.contains('active') ? Modal.closeConfirm(false) : Modal.close(); } });
    },
    open: (title, content, onConfirm = null) => {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = content;
        const confirmBtn = document.getElementById('modal-confirm');
        if (onConfirm) { confirmBtn.classList.remove('hidden'); confirmBtn.onclick = () => { if (onConfirm()) Modal.close(); }; }
        else { confirmBtn.classList.add('hidden'); }
        Modal.overlay.classList.remove('hidden');
        setTimeout(() => Modal.overlay.classList.add('active'), 10);
        const firstInput = Modal.modal.querySelector('input, select');
        if (firstInput) firstInput.focus();
    },
    close: () => { Modal.overlay?.classList.remove('active'); setTimeout(() => Modal.overlay?.classList.add('hidden'), 300); },
    confirm: (title, message) => new Promise((resolve) => {
        document.getElementById('confirm-title').textContent = title;
        document.getElementById('confirm-message').textContent = message;
        Modal.confirmCallback = resolve;
        Modal.confirmOverlay.classList.remove('hidden');
        setTimeout(() => Modal.confirmOverlay.classList.add('active'), 10);
    }),
    closeConfirm: (result) => { Modal.confirmOverlay?.classList.remove('active'); setTimeout(() => Modal.confirmOverlay?.classList.add('hidden'), 300); if (Modal.confirmCallback) { Modal.confirmCallback(result); Modal.confirmCallback = null; } }
};

const Navigation = {
    init: () => {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => { e.preventDefault(); Navigation.navigateTo(link.dataset.page); });
        });
        document.getElementById('mobile-menu-toggle')?.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            if (sidebar && overlay) {
                sidebar.classList.toggle('mobile-open');
                overlay.classList.toggle('active');
            }
        });
        document.getElementById('sidebar-overlay')?.addEventListener('click', () => {
            document.getElementById('sidebar').classList.remove('mobile-open');
            document.getElementById('sidebar-overlay').classList.remove('active');
        });
        document.getElementById('main-content')?.addEventListener('click', (e) => {
            // Don't close if clicking on mobile menu button
            if (e.target.closest('#mobile-menu-toggle')) return;
            document.getElementById('sidebar')?.classList.remove('mobile-open');
            document.getElementById('sidebar-overlay')?.classList.remove('active');
        });
        window.addEventListener('hashchange', () => Navigation.navigateTo(window.location.hash.slice(1) || 'dashboard', false));
        Navigation.navigateTo(window.location.hash.slice(1) || 'dashboard', false);
    },
    navigateTo: (page, updateHash = true) => {
        // Close mobile sidebar
        document.getElementById('sidebar')?.classList.remove('mobile-open');
        document.getElementById('sidebar-overlay')?.classList.remove('active');
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
            link.toggleAttribute('aria-current', link.dataset.page === page);
        });
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(`page-${page}`)?.classList.add('active');
        const titleEl = document.getElementById('page-title');
        if (titleEl) titleEl.textContent = Utils.t(page);
        if (updateHash) window.location.hash = page;
        State.currentPage = page;
        Navigation.refreshPage(page);
    },
    refreshPage: (page) => {
        switch (page) {
            case 'dashboard': Dashboard.render(); break;
            case 'station': Station.render(); break;
            case 'shop': Shop.render(); break;
            case 'inventory': Inventory.render(); break;
            case 'transactions': Transactions.render(); break;
            case 'settings': Settings.render(); break;
        }
    }
};

const Theme = {
    init: () => {
        Theme.apply(State.settings.theme);
        document.getElementById('theme-toggle')?.addEventListener('click', () => {
            const themes = ['light', 'dark', 'neon'];
            Theme.apply(themes[(themes.indexOf(State.settings.theme) + 1) % themes.length]);
        });
    },
    apply: (theme) => {
        document.body.setAttribute('data-theme', theme);
        State.settings.theme = theme;
        Storage.save(CONFIG.STORAGE_KEYS.SETTINGS, State.settings);
        document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.theme === theme));
    }
};

const Language = {
    init: () => {
        Language.apply(State.settings.language);
        document.getElementById('lang-toggle')?.addEventListener('click', () => Language.apply(State.settings.language === 'en' ? 'ur' : 'en'));
    },
    apply: (lang) => {
        State.settings.language = lang;
        document.documentElement.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', lang);
        const langToggle = document.getElementById('lang-toggle');
        if (langToggle) langToggle.textContent = lang.toUpperCase();
        Storage.save(CONFIG.STORAGE_KEYS.SETTINGS, State.settings);
        document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = Utils.t(el.dataset.i18n); });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = Utils.t(el.dataset.i18nPlaceholder); });
        document.querySelectorAll('.lang-option-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
        Navigation.refreshPage(State.currentPage);
    }
};

const Dashboard = {
    render: () => {
        Dashboard.updateKPIs();
        Dashboard.renderStockBars();
        Dashboard.renderPieChart();
        Dashboard.renderAlerts();
        Dashboard.renderRecentTransactions();
    },
    updateKPIs: () => {
        const today = new Date().toDateString();
        const todayTransactions = State.transactions.filter(t => new Date(t.date).toDateString() === today);
        const totalRevenue = State.transactions.filter(t => t.type !== 'refill').reduce((sum, t) => sum + (t.receivedAmount || t.amount || 0), 0);
        const todaySales = todayTransactions.filter(t => t.type === 'gas_sale').reduce((sum, t) => sum + (t.quantity || 0), 0);
        const totalStock = State.gasTypes.reduce((sum, g) => sum + (g.stock || 0), 0);
        const totalPending = State.transactions.filter(t => t.type === 'gas_sale' || t.type === 'shop_sale').reduce((sum, t) => sum + (t.pendingAmount || 0), 0);
        
        const revenueEl = document.getElementById('kpi-revenue');
        const salesEl = document.getElementById('kpi-sales');
        const stockEl = document.getElementById('kpi-stock');
        const pendingEl = document.getElementById('kpi-pending');
        
        if (revenueEl) revenueEl.textContent = Utils.formatCurrency(totalRevenue);
        if (salesEl) salesEl.textContent = `${Utils.formatNumber(todaySales)} ${CONFIG.UNIT}`;
        if (stockEl) stockEl.textContent = `${Utils.formatNumber(totalStock)} ${CONFIG.UNIT}`;
        if (pendingEl) pendingEl.textContent = Utils.formatCurrency(totalPending);
    },
    renderStockBars: () => {
        const container = document.getElementById('stock-bars');
        if (!container) return;
        const maxStock = Math.max(...State.gasTypes.map(g => g.stock || 0), 1);
        container.innerHTML = State.gasTypes.map(gas => {
            const percentage = ((gas.stock || 0) / maxStock) * 100;
            const isLow = (gas.stock || 0) <= (gas.threshold || 0);
            return `<div class="stock-item">
                <span class="stock-label">${Utils.escapeHtml(Utils.getName(gas))}</span>
                <div class="stock-bar-container">
                    <div class="stock-bar ${isLow ? 'low' : ''}" style="width: ${percentage}%; background: linear-gradient(90deg, ${gas.color}, ${gas.color}88);"></div>
                </div>
                <span class="stock-value">${Utils.formatNumber(gas.stock || 0)} ${CONFIG.UNIT}</span>
            </div>`;
        }).join('');
    },
    renderPieChart: () => {
        const container = document.getElementById('gas-pie-chart');
        const legend = document.getElementById('gas-legend');
        if (!container || !legend) return;
        
        const totalSales = State.transactions.filter(t => t.type === 'gas_sale').reduce((acc, t) => {
            acc[t.gasTypeId] = (acc[t.gasTypeId] || 0) + (t.quantity || 0);
            return acc;
        }, {});
        const total = Object.values(totalSales).reduce((a, b) => a + b, 0) || 1;
        
        let gradient = 'conic-gradient(';
        let offset = 0;
        const legendItems = [];
        
        State.gasTypes.forEach((gas, i) => {
            const value = totalSales[gas.id] || 0;
            const percentage = (value / total) * 100;
            if (i > 0) gradient += ', ';
            gradient += `${gas.color} ${offset}% ${offset + percentage}%`;
            offset += percentage;
            legendItems.push(`<div class="legend-item"><span class="legend-color" style="background: ${gas.color};"></span> ${Utils.escapeHtml(Utils.getName(gas))}</div>`);
        });
        gradient += ')';
        
        container.innerHTML = `<div class="pie-chart-inner" style="background: ${gradient};"><div class="pie-center">${Utils.formatNumber(total)} ${CONFIG.UNIT}</div></div>`;
        legend.innerHTML = legendItems.join('');
    },
    renderAlerts: () => {
        const container = document.getElementById('dashboard-alerts');
        if (!container) return;
        const alerts = [];
        State.gasTypes.forEach(gas => {
            if ((gas.stock || 0) <= (gas.threshold || 0)) {
                alerts.push({ type: gas.stock === 0 ? 'danger' : 'warning', text: `${Utils.t('lowStockAlert')}: ${Utils.getName(gas)} (${gas.stock || 0} ${CONFIG.UNIT})` });
            }
        });
        State.products.forEach(p => {
            if ((p.stock || 0) <= 5) {
                alerts.push({ type: p.stock === 0 ? 'danger' : 'warning', text: `${Utils.t('lowStockAlert')}: ${Utils.getName(p)} (${p.stock || 0})` });
            }
        });
        if (alerts.length === 0) alerts.push({ type: 'success', text: Utils.t('systemReady') });
        
        container.innerHTML = alerts.map(a => `<div class="alert-item ${a.type}"><span class="alert-icon-emoji">${a.type === 'success' ? '✅' : a.type === 'danger' ? '🚨' : '⚠️'}</span><span class="alert-text">${Utils.escapeHtml(a.text)}</span></div>`).join('');
    },
    renderRecentTransactions: () => {
        const tbody = document.getElementById('dashboard-transactions-body');
        if (!tbody) return;
        const recent = State.transactions.slice(-5).reverse();
        tbody.innerHTML = recent.map(t => {
            const gas = State.gasTypes.find(g => g.id === t.gasTypeId);
            const product = State.products.find(p => p.id === t.productId);
            const itemName = gas ? Utils.getName(gas) : product ? Utils.getName(product) : '-';
            const unit = (t.type === 'gas_sale' || t.type === 'refill') ? CONFIG.UNIT : '';
            return `<tr><td>#${t.id.slice(-6)}</td><td><span class="type-badge ${t.type}">${Utils.t(t.type)}</span></td><td>${Utils.escapeHtml(itemName)}</td><td>${t.quantity || 0} ${unit}</td><td>${Utils.formatCurrency(t.amount || 0)}</td><td>${Utils.formatDate(t.date)}</td></tr>`;
        }).join('') || `<tr><td colspan="6" class="empty-row">No transactions yet</td></tr>`;
    }
};

const Station = {
    render: () => {
        Station.renderGasTypes();
        Station.renderRecentSales();
        Station.renderRecentRefills();
    },
    renderGasTypes: () => {
        const container = document.getElementById('gas-types-grid');
        if (!container) return;
        container.innerHTML = State.gasTypes.map(gas => {
            const isLow = (gas.stock || 0) <= (gas.threshold || 0);
            return `<div class="gas-card glass-card" data-type="${gas.id}" style="--gas-color: ${gas.color};">
                <div class="gas-card-header">
                    <div class="gas-icon-wrapper" style="background: ${gas.color}20; color: ${gas.color};">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                            <path d="M19.77 7.23l.01-.01-3.72-3.72L15 4.56l2.11 2.11c-.94.36-1.61 1.26-1.61 2.33 0 1.38 1.12 2.5 2.5 2.5.36 0 .69-.08 1-.21v7.21c0 .55-.45 1-1 1s-1-.45-1-1V14c0-1.1-.9-2-2-2h-1V5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v16h10v-7.5h1.5v5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V9c0-.69-.28-1.32-.73-1.77z"/>
                        </svg>
                    </div>
                    <button class="edit-gas-btn" onclick="Station.showEditGasModal('${gas.id}')" title="${Utils.t('edit')}">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
                    </button>
                </div>
                <h4 class="gas-name">${Utils.escapeHtml(Utils.getName(gas))}</h4>
                <div class="gas-stock ${isLow ? 'low' : ''}">${Utils.formatNumber(gas.stock || 0)} <small>${CONFIG.UNIT}</small></div>
                <div class="gas-price">${Utils.formatCurrency(gas.price || 0)} / ${CONFIG.UNIT}</div>
                <div class="gas-card-actions">
                    <button class="btn btn-primary" onclick="Station.showSaleModal('${gas.id}')">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
                        ${Utils.t('recordSale')}
                    </button>
                    <button class="btn btn-secondary" onclick="Station.showRefillModal('${gas.id}')">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.66 8L12 2.35 6.34 8C4.78 9.56 4 11.64 4 13.64s.78 4.11 2.34 5.67 3.61 2.35 5.66 2.35 4.1-.79 5.66-2.35S20 15.64 20 13.64 19.22 9.56 17.66 8z"/></svg>
                        ${Utils.t('refillStock')}
                    </button>
                </div>
            </div>`;
        }).join('') || '<div class="empty-state">No gas types added yet</div>';
    },
    renderRecentSales: () => {
        const tbody = document.getElementById('gas-sales-body');
        if (!tbody) return;
        const sales = State.transactions.filter(t => t.type === 'gas_sale').slice(-10).reverse();
        tbody.innerHTML = sales.map(t => {
            const gas = State.gasTypes.find(g => g.id === t.gasTypeId);
            const status = t.paymentStatus || 'paid';
            const pending = t.pendingAmount || 0;
            const received = t.receivedAmount !== undefined ? t.receivedAmount : t.amount;
            const statusClass = status === 'paid' ? 'paid' : status === 'unpaid' ? 'unpaid' : 'partial';
            const showPayBtn = status !== 'paid' && pending > 0;
            return `<tr>
                <td>#${t.id.slice(-6)}</td>
                <td><span class="gas-badge" style="background: ${gas?.color || '#666'}20; color: ${gas?.color || '#666'};">${Utils.escapeHtml(gas ? Utils.getName(gas) : '-')}</span></td>
                <td>${t.quantity || 0} ${CONFIG.UNIT}</td>
                <td class="amount-cell">${Utils.formatCurrency(t.amount || 0)}</td>
                <td class="received-cell">${Utils.formatCurrency(received)}</td>
                <td class="pending-cell ${pending > 0 ? 'has-pending' : ''}">${Utils.formatCurrency(pending)}</td>
                <td><span class="payment-badge ${statusClass}">${Utils.t(status)}</span></td>
                <td>${Utils.escapeHtml(t.customer || '-')}</td>
                <td class="actions-cell">
                    <button class="btn btn-sm btn-secondary" onclick="Receipt.print('${t.id}')" title="${Utils.t('printReceipt')}">🧾</button>
                    ${showPayBtn ? `<button class="btn btn-sm btn-success" onclick="Station.showPaymentModal('${t.id}')">${Utils.t('markAsPaid')}</button>` : ''}
                </td>
            </tr>`;
        }).join('') || `<tr><td colspan="9" class="empty-row">No sales yet</td></tr>`;
    },
    showPaymentModal: (transactionId) => {
        const t = State.transactions.find(tr => tr.id === transactionId);
        if (!t) return;
        const pending = t.pendingAmount || 0;
        Modal.open(Utils.t('receivedAmount'), `
            <div class="form-group">
                <label>${Utils.t('pendingAmount')}</label>
                <div class="pending-display-large">${Utils.formatCurrency(pending)}</div>
            </div>
            <div class="form-group">
                <label>${Utils.t('receivedAmount')}</label>
                <input type="number" id="payment-amount" class="form-input" value="${pending}" min="0" max="${pending}">
            </div>
        `, () => {
            const amount = parseFloat(document.getElementById('payment-amount').value) || 0;
            t.receivedAmount = (t.receivedAmount || 0) + amount;
            t.pendingAmount = Math.max(0, (t.amount || 0) - t.receivedAmount);
            t.paymentStatus = t.pendingAmount <= 0 ? 'paid' : 'partial';
            Storage.saveState();
            Toast.show('success', Utils.t('paymentReceived'));
            Station.render();
            Dashboard.render();
            return true;
        });
    },
    renderRecentRefills: () => {
        const tbody = document.getElementById('gas-refills-body');
        if (!tbody) return;
        const refills = State.transactions.filter(t => t.type === 'refill').slice(-10).reverse();
        tbody.innerHTML = refills.map(t => {
            const gas = State.gasTypes.find(g => g.id === t.gasTypeId);
            return `<tr>
                <td>#${t.id.slice(-6)}</td>
                <td><span class="gas-badge" style="background: ${gas?.color || '#666'}20; color: ${gas?.color || '#666'};">${Utils.escapeHtml(gas ? Utils.getName(gas) : '-')}</span></td>
                <td>${t.quantity || 0} ${CONFIG.UNIT}</td>
                <td>${Utils.formatCurrency(t.purchaseRate || 0)}</td>
                <td class="purchase-amount">${Utils.formatCurrency(t.amount || 0)}</td>
                <td>${Utils.escapeHtml(t.supplier || '-')}</td>
                <td>${Utils.formatDate(t.date)}</td>
                <td><button class="btn btn-sm btn-secondary" onclick="Receipt.print('${t.id}')" title="${Utils.t('printReceipt')}">🧾</button></td>
            </tr>`;
        }).join('') || `<tr><td colspan="8" class="empty-row">No refills yet</td></tr>`;
    },
    showSaleModal: (gasId) => {
        const gas = State.gasTypes.find(g => g.id === gasId);
        if (!gas) return;
        Modal.open(`${Utils.t('recordSale')} - ${Utils.getName(gas)}`, `
            <div class="form-group">
                <label>${Utils.t('quantity')} <small>(${Utils.t('available')}: ${gas.stock || 0} ${CONFIG.UNIT})</small></label>
                <input type="number" id="sale-quantity" class="form-input" min="0.1" max="${gas.stock}" step="0.1" placeholder="${Utils.t('enterQuantity')}">
            </div>
            <div class="form-group">
                <label>${Utils.t('pricePerKg')}</label>
                <input type="number" id="sale-price" class="form-input" value="${gas.price}" min="1">
            </div>
            <div class="form-group">
                <label>${Utils.t('customer')}</label>
                <input type="text" id="sale-customer" class="form-input" placeholder="${Utils.t('enterCustomerName')}">
            </div>
            <div class="form-group total-display">
                <label>${Utils.t('total')}</label>
                <div id="sale-total" class="total-value">${Utils.formatCurrency(0)}</div>
            </div>
            <div class="form-group">
                <label>${Utils.t('paymentStatus')}</label>
                <select id="sale-payment-status" class="form-select">
                    <option value="paid">${Utils.t('paid')}</option>
                    <option value="unpaid">${Utils.t('unpaid')}</option>
                    <option value="partial">${Utils.t('partial')}</option>
                </select>
            </div>
            <div class="form-group" id="received-amount-group" style="display:none;">
                <label>${Utils.t('receivedAmount')}</label>
                <input type="number" id="sale-received" class="form-input" min="0" placeholder="0">
                <div id="pending-display" class="pending-amount-display"></div>
            </div>
        `, () => Station.recordSale(gasId));
        
        const qtyInput = document.getElementById('sale-quantity');
        const priceInput = document.getElementById('sale-price');
        const statusSelect = document.getElementById('sale-payment-status');
        const receivedGroup = document.getElementById('received-amount-group');
        const receivedInput = document.getElementById('sale-received');
        const pendingDisplay = document.getElementById('pending-display');
        
        const getTotal = () => (parseFloat(qtyInput.value) || 0) * (parseFloat(priceInput.value) || 0);
        
        const updateTotal = () => {
            const total = getTotal();
            document.getElementById('sale-total').textContent = Utils.formatCurrency(total);
            updatePending();
        };
        
        const updatePending = () => {
            const total = getTotal();
            const received = parseFloat(receivedInput.value) || 0;
            const pending = total - received;
            pendingDisplay.innerHTML = `<span class="pending-label">${Utils.t('pendingAmount')}:</span> <span class="pending-value">${Utils.formatCurrency(Math.max(0, pending))}</span>`;
        };
        
        statusSelect.addEventListener('change', () => {
            const status = statusSelect.value;
            if (status === 'partial') {
                receivedGroup.style.display = 'block';
                receivedInput.value = '';
                updatePending();
            } else {
                receivedGroup.style.display = 'none';
            }
        });
        
        qtyInput.addEventListener('input', updateTotal);
        priceInput.addEventListener('input', updateTotal);
        receivedInput.addEventListener('input', updatePending);
    },
    recordSale: (gasId) => {
        const gas = State.gasTypes.find(g => g.id === gasId);
        const quantity = parseFloat(document.getElementById('sale-quantity').value);
        const price = parseFloat(document.getElementById('sale-price').value);
        const customer = document.getElementById('sale-customer').value.trim();
        const paymentStatus = document.getElementById('sale-payment-status').value;
        const totalAmount = quantity * price;
        let receivedAmount = totalAmount;
        
        if (paymentStatus === 'unpaid') {
            receivedAmount = 0;
        } else if (paymentStatus === 'partial') {
            receivedAmount = parseFloat(document.getElementById('sale-received').value) || 0;
        }
        
        if (!quantity || quantity <= 0 || quantity > (gas.stock || 0)) {
            Toast.show('error', Utils.t('invalidData'));
            return false;
        }
        
        gas.stock = (gas.stock || 0) - quantity;
        State.transactions.push({
            id: Utils.generateId(), type: 'gas_sale', gasTypeId: gasId,
            quantity, pricePerKg: price, amount: totalAmount,
            receivedAmount, pendingAmount: totalAmount - receivedAmount,
            paymentStatus, customer, date: new Date().toISOString()
        });
        Storage.saveState();
        Toast.show('success', Utils.t('saleRecorded'));
        Station.render();
        Dashboard.render();
        return true;
    },
    showRefillModal: (gasId) => {
        const gas = State.gasTypes.find(g => g.id === gasId);
        if (!gas) return;
        Modal.open(`${Utils.t('refillStock')} - ${Utils.getName(gas)}`, `
            <div class="form-group">
                <label>${Utils.t('quantity')} <small>(${Utils.t('currentStock')}: ${gas.stock || 0} ${CONFIG.UNIT})</small></label>
                <input type="number" id="refill-quantity" class="form-input" min="1" step="0.1" placeholder="${Utils.t('enterQuantity')}">
            </div>
            <div class="form-group">
                <label>${Utils.t('purchaseRate')} <small>(${Utils.t('perKg')})</small></label>
                <input type="number" id="refill-rate" class="form-input" min="1" placeholder="${Utils.t('enterPurchaseRate')}">
            </div>
            <div class="form-group">
                <label>${Utils.t('supplier')}</label>
                <input type="text" id="refill-supplier" class="form-input" placeholder="${Utils.t('enterSupplierName')}">
            </div>
            <div class="form-group total-display purchase-total">
                <label>${Utils.t('totalPurchaseCost')}</label>
                <div id="refill-total" class="total-value purchase">${Utils.formatCurrency(0)}</div>
            </div>
        `, () => Station.refillStock(gasId));
        
        const qtyInput = document.getElementById('refill-quantity');
        const rateInput = document.getElementById('refill-rate');
        const updateTotal = () => {
            const total = (parseFloat(qtyInput.value) || 0) * (parseFloat(rateInput.value) || 0);
            document.getElementById('refill-total').textContent = Utils.formatCurrency(total);
        };
        qtyInput.addEventListener('input', updateTotal);
        rateInput.addEventListener('input', updateTotal);
    },
    refillStock: (gasId) => {
        const gas = State.gasTypes.find(g => g.id === gasId);
        const quantity = parseFloat(document.getElementById('refill-quantity').value);
        const purchaseRate = parseFloat(document.getElementById('refill-rate').value) || 0;
        const supplier = document.getElementById('refill-supplier').value.trim();
        const totalCost = quantity * purchaseRate;
        
        if (!quantity || quantity <= 0) { Toast.show('error', Utils.t('invalidData')); return false; }
        
        gas.stock = (gas.stock || 0) + quantity;
        State.transactions.push({ 
            id: Utils.generateId(), 
            type: 'refill', 
            gasTypeId: gasId, 
            quantity, 
            purchaseRate,
            amount: totalCost,
            supplier,
            date: new Date().toISOString() 
        });
        Storage.saveState();
        Toast.show('success', Utils.t('stockRefilled'));
        Station.render();
        Dashboard.render();
        return true;
    },
    showEditGasModal: (gasId) => {
        const gas = State.gasTypes.find(g => g.id === gasId);
        if (!gas) return;
        Modal.open(`${Utils.t('edit')} - ${Utils.getName(gas)}`, `
            <div class="form-group"><label>${Utils.t('gasName')}</label><input type="text" id="edit-gas-name" class="form-input" value="${Utils.escapeHtml(gas.name)}"></div>
            <div class="form-group"><label>${Utils.t('urduName')}</label><input type="text" id="edit-gas-name-ur" class="form-input" value="${Utils.escapeHtml(gas.nameUr || '')}" dir="rtl"></div>
            <div class="form-group"><label>${Utils.t('pricePerKgLabel')}</label><input type="number" id="edit-gas-price" class="form-input" value="${gas.price}" min="1"></div>
            <div class="form-group"><label>${Utils.t('currentStock')}</label><input type="number" id="edit-gas-stock" class="form-input" value="${gas.stock}" min="0" step="0.1"></div>
            <div class="form-group"><label>${Utils.t('thresholdLabel')}</label><input type="number" id="edit-gas-threshold" class="form-input" value="${gas.threshold}" min="0"></div>
            <div class="form-group"><label>${Utils.t('colorLabel')}</label><input type="color" id="edit-gas-color" class="form-input color-input" value="${gas.color}"></div>
        `, () => {
            gas.name = document.getElementById('edit-gas-name').value.trim() || gas.name;
            gas.nameUr = document.getElementById('edit-gas-name-ur').value.trim();
            gas.price = parseFloat(document.getElementById('edit-gas-price').value) || gas.price;
            gas.stock = parseFloat(document.getElementById('edit-gas-stock').value) || 0;
            gas.threshold = parseFloat(document.getElementById('edit-gas-threshold').value) || 0;
            gas.color = document.getElementById('edit-gas-color').value || gas.color;
            Storage.saveState();
            Toast.show('success', Utils.t('itemUpdated'));
            Station.render();
            Dashboard.render();
            Inventory.render();
            return true;
        });
    }
};

const Shop = {
    render: () => {
        Shop.renderProducts();
        Shop.renderRecentSales();
    },
    renderProducts: () => {
        const container = document.getElementById('products-grid');
        if (!container) return;
        container.innerHTML = State.products.map(p => {
            const isLow = (p.stock || 0) <= 5;
            return `<div class="product-card glass-card">
                <div class="product-card-header">
                    <div class="product-icon-wrapper">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                            <path d="M18.36 9l.6 3H5.04l.6-3h12.72M20 4H4v2h16V4zm0 3H4l-1 5v2h1v6h10v-6h4v6h2v-6h1v-2l-1-5zM6 18v-4h6v4H6z"/>
                        </svg>
                    </div>
                    <button class="edit-product-btn" onclick="Shop.showEditModal('${p.id}')" title="${Utils.t('edit')}">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
                    </button>
                </div>
                <h4 class="product-name">${Utils.escapeHtml(Utils.getName(p))}</h4>
                <div class="product-category">${Utils.t(p.category) || p.category}</div>
                <div class="product-stock ${isLow ? 'low' : ''}">${p.stock || 0} <small>${Utils.t('inStock')}</small></div>
                <div class="product-price">${Utils.formatCurrency(p.price || 0)}</div>
                <div class="product-card-actions">
                    <button class="btn btn-primary" onclick="Shop.showSaleModal('${p.id}')">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
                        ${Utils.t('recordSale')}
                    </button>
                </div>
            </div>`;
        }).join('') || '<div class="empty-state">No products added yet</div>';
    },
    renderRecentSales: () => {
        const tbody = document.getElementById('shop-sales-body');
        if (!tbody) return;
        const sales = State.transactions.filter(t => t.type === 'shop_sale').slice(-10).reverse();
        tbody.innerHTML = sales.map(t => {
            const product = State.products.find(p => p.id === t.productId);
            return `<tr>
                <td>#${t.id.slice(-6)}</td>
                <td>${Utils.escapeHtml(product ? Utils.getName(product) : '-')}</td>
                <td>${t.quantity || 0}</td>
                <td>${Utils.formatCurrency(t.pricePerUnit || 0)}</td>
                <td class="amount-cell">${Utils.formatCurrency(t.amount || 0)}</td>
                <td>${Utils.formatDate(t.date)}</td>
                <td><button class="btn btn-sm btn-secondary" onclick="Receipt.print('${t.id}')" title="${Utils.t('printReceipt')}">🧾</button></td>
            </tr>`;
        }).join('') || `<tr><td colspan="7" class="empty-row">No sales yet</td></tr>`;
    },
    showSaleModal: (productId) => {
        const product = State.products.find(p => p.id === productId);
        if (!product) return;
        Modal.open(`${Utils.t('recordSale')} - ${Utils.getName(product)}`, `
            <div class="form-group">
                <label>${Utils.t('quantity')} <small>(${Utils.t('available')}: ${product.stock || 0})</small></label>
                <input type="number" id="shop-sale-quantity" class="form-input" min="1" max="${product.stock}" value="1">
            </div>
            <div class="form-group">
                <label>${Utils.t('price')}</label>
                <input type="number" id="shop-sale-price" class="form-input" value="${product.price}" min="1">
            </div>
            <div class="form-group total-display">
                <label>${Utils.t('total')}</label>
                <div id="shop-sale-total" class="total-value">${Utils.formatCurrency(product.price)}</div>
            </div>
        `, () => Shop.recordSale(productId));
        
        const qtyInput = document.getElementById('shop-sale-quantity');
        const priceInput = document.getElementById('shop-sale-price');
        const updateTotal = () => {
            const total = (parseInt(qtyInput.value) || 0) * (parseFloat(priceInput.value) || 0);
            document.getElementById('shop-sale-total').textContent = Utils.formatCurrency(total);
        };
        qtyInput.addEventListener('input', updateTotal);
        priceInput.addEventListener('input', updateTotal);
    },
    recordSale: (productId) => {
        const product = State.products.find(p => p.id === productId);
        const quantity = parseInt(document.getElementById('shop-sale-quantity').value);
        const price = parseFloat(document.getElementById('shop-sale-price').value);
        if (!quantity || quantity <= 0 || quantity > (product.stock || 0)) { Toast.show('error', Utils.t('invalidData')); return false; }
        product.stock = (product.stock || 0) - quantity;
        const totalAmount = quantity * price;
        State.transactions.push({ 
            id: Utils.generateId(), type: 'shop_sale', productId, quantity, 
            pricePerUnit: price, amount: totalAmount,
            receivedAmount: totalAmount, pendingAmount: 0, paymentStatus: 'paid',
            date: new Date().toISOString() 
        });
        Storage.saveState();
        Toast.show('success', Utils.t('saleRecorded'));
        Shop.render();
        Dashboard.render();
        return true;
    },
    showEditModal: (productId) => {
        const product = State.products.find(p => p.id === productId);
        if (!product) return;
        Modal.open(`${Utils.t('edit')} - ${Utils.getName(product)}`, `
            <div class="form-group"><label>${Utils.t('productName')}</label><input type="text" id="edit-product-name" class="form-input" value="${Utils.escapeHtml(product.name)}"></div>
            <div class="form-group"><label>${Utils.t('urduName')}</label><input type="text" id="edit-product-name-ur" class="form-input" value="${Utils.escapeHtml(product.nameUr || '')}" dir="rtl"></div>
            <div class="form-group"><label>${Utils.t('category')}</label>
                <select id="edit-product-category" class="form-select">
                    <option value="cylinders" ${product.category === 'cylinders' ? 'selected' : ''}>${Utils.t('cylinders')}</option>
                    <option value="accessories" ${product.category === 'accessories' ? 'selected' : ''}>${Utils.t('accessories')}</option>
                    <option value="other" ${product.category === 'other' ? 'selected' : ''}>${Utils.t('other')}</option>
                </select>
            </div>
            <div class="form-group"><label>${Utils.t('price')}</label><input type="number" id="edit-product-price" class="form-input" value="${product.price}" min="1"></div>
            <div class="form-group"><label>${Utils.t('productStock')}</label><input type="number" id="edit-product-stock" class="form-input" value="${product.stock}" min="0"></div>
        `, () => {
            product.name = document.getElementById('edit-product-name').value.trim() || product.name;
            product.nameUr = document.getElementById('edit-product-name-ur').value.trim();
            product.category = document.getElementById('edit-product-category').value;
            product.price = parseFloat(document.getElementById('edit-product-price').value) || product.price;
            product.stock = parseInt(document.getElementById('edit-product-stock').value) || 0;
            Storage.saveState();
            Toast.show('success', Utils.t('itemUpdated'));
            Shop.render();
            Inventory.render();
            return true;
        });
    },
    showAddModal: () => {
        Modal.open(Utils.t('addProduct'), `
            <div class="form-group"><label>${Utils.t('productName')}</label><input type="text" id="new-product-name" class="form-input" placeholder="${Utils.t('productName')}"></div>
            <div class="form-group"><label>${Utils.t('urduName')}</label><input type="text" id="new-product-name-ur" class="form-input" placeholder="اردو نام" dir="rtl"></div>
            <div class="form-group"><label>${Utils.t('category')}</label>
                <select id="new-product-category" class="form-select">
                    <option value="cylinders">${Utils.t('cylinders')}</option>
                    <option value="accessories">${Utils.t('accessories')}</option>
                    <option value="other">${Utils.t('other')}</option>
                </select>
            </div>
            <div class="form-group"><label>${Utils.t('price')}</label><input type="number" id="new-product-price" class="form-input" min="1" placeholder="${Utils.t('price')}"></div>
            <div class="form-group"><label>${Utils.t('productStock')}</label><input type="number" id="new-product-stock" class="form-input" min="0" placeholder="${Utils.t('productStock')}"></div>
        `, () => {
            const name = document.getElementById('new-product-name').value.trim();
            const nameUr = document.getElementById('new-product-name-ur').value.trim();
            const category = document.getElementById('new-product-category').value;
            const price = parseFloat(document.getElementById('new-product-price').value);
            const stock = parseInt(document.getElementById('new-product-stock').value) || 0;
            if (!name || !price) { Toast.show('error', Utils.t('invalidData')); return false; }
            State.products.push({ id: Utils.generateId(), name, nameUr, category, price, stock });
            Storage.saveState();
            Toast.show('success', Utils.t('itemAdded'));
            Shop.render();
            Inventory.render();
            return true;
        });
    }
};

const Inventory = {
    render: () => {
        Inventory.updateSummary();
        Inventory.renderGasInventory();
        Inventory.renderShopInventory();
    },
    updateSummary: () => {
        const totalGas = State.gasTypes.reduce((sum, g) => sum + (g.stock || 0), 0);
        const totalProducts = State.products.length;
        const lowStockGas = State.gasTypes.filter(g => (g.stock || 0) <= (g.threshold || 0)).length;
        const lowStockProducts = State.products.filter(p => (p.stock || 0) <= 5).length;
        
        const gasStockEl = document.getElementById('total-gas-stock');
        const productsEl = document.getElementById('total-products');
        const lowStockEl = document.getElementById('low-stock-items');
        
        if (gasStockEl) gasStockEl.textContent = `${Utils.formatNumber(totalGas)} ${CONFIG.UNIT}`;
        if (productsEl) productsEl.textContent = totalProducts;
        if (lowStockEl) lowStockEl.textContent = lowStockGas + lowStockProducts;
    },
    renderGasInventory: () => {
        const tbody = document.getElementById('gas-inventory-body');
        if (!tbody) return;
        tbody.innerHTML = State.gasTypes.map(gas => {
            const status = (gas.stock || 0) === 0 ? 'out-of-stock' : (gas.stock || 0) <= (gas.threshold || 0) ? 'low-stock' : 'in-stock';
            const statusText = (gas.stock || 0) === 0 ? Utils.t('outOfStock') : (gas.stock || 0) <= (gas.threshold || 0) ? Utils.t('lowStock') : Utils.t('inStock');
            return `<tr>
                <td><span class="gas-indicator" style="background: ${gas.color};"></span>${Utils.escapeHtml(Utils.getName(gas))}</td>
                <td>${Utils.formatNumber(gas.stock || 0)} ${CONFIG.UNIT}</td>
                <td>${gas.threshold || 0} ${CONFIG.UNIT}</td>
                <td>${Utils.formatCurrency(gas.price || 0)}</td>
                <td><span class="status-badge ${status}">${statusText}</span></td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="Station.showEditGasModal('${gas.id}')">${Utils.t('edit')}</button>
                    <button class="btn btn-sm btn-danger" onclick="Inventory.deleteGas('${gas.id}')">${Utils.t('delete')}</button>
                </td>
            </tr>`;
        }).join('');
    },
    renderShopInventory: () => {
        const tbody = document.getElementById('shop-inventory-body');
        if (!tbody) return;
        tbody.innerHTML = State.products.map(p => {
            const status = (p.stock || 0) === 0 ? 'out-of-stock' : (p.stock || 0) <= 5 ? 'low-stock' : 'in-stock';
            const statusText = (p.stock || 0) === 0 ? Utils.t('outOfStock') : (p.stock || 0) <= 5 ? Utils.t('lowStock') : Utils.t('inStock');
            return `<tr>
                <td>${Utils.escapeHtml(Utils.getName(p))}</td>
                <td>${Utils.t(p.category) || p.category}</td>
                <td>${p.stock || 0}</td>
                <td>${Utils.formatCurrency(p.price || 0)}</td>
                <td><span class="status-badge ${status}">${statusText}</span></td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="Shop.showEditModal('${p.id}')">${Utils.t('edit')}</button>
                    <button class="btn btn-sm btn-danger" onclick="Inventory.deleteProduct('${p.id}')">${Utils.t('delete')}</button>
                </td>
            </tr>`;
        }).join('') || `<tr><td colspan="6" class="empty-row">No products</td></tr>`;
    },
    deleteGas: async (gasId) => {
        const confirmed = await Modal.confirm(Utils.t('delete'), Utils.t('confirmDelete'));
        if (!confirmed) return;
        State.gasTypes = State.gasTypes.filter(g => g.id !== gasId);
        Storage.saveState();
        Toast.show('success', Utils.t('itemDeleted'));
        Inventory.render();
        Station.render();
        Dashboard.render();
    },
    deleteProduct: async (productId) => {
        const confirmed = await Modal.confirm(Utils.t('delete'), Utils.t('confirmDelete'));
        if (!confirmed) return;
        State.products = State.products.filter(p => p.id !== productId);
        Storage.saveState();
        Toast.show('success', Utils.t('itemDeleted'));
        Inventory.render();
        Shop.render();
    },
    showAddGasModal: () => {
        Modal.open(Utils.t('addGasType'), `
            <div class="form-group"><label>${Utils.t('gasName')}</label><input type="text" id="new-gas-name" class="form-input" placeholder="e.g., LPG, Oxygen"></div>
            <div class="form-group"><label>${Utils.t('urduName')}</label><input type="text" id="new-gas-name-ur" class="form-input" placeholder="اردو نام" dir="rtl"></div>
            <div class="form-group"><label>${Utils.t('pricePerKgLabel')}</label><input type="number" id="new-gas-price" class="form-input" min="1" placeholder="250"></div>
            <div class="form-group"><label>${Utils.t('initialStock')}</label><input type="number" id="new-gas-stock" class="form-input" min="0" placeholder="100"></div>
            <div class="form-group"><label>${Utils.t('thresholdLabel')}</label><input type="number" id="new-gas-threshold" class="form-input" min="0" placeholder="50"></div>
            <div class="form-group"><label>${Utils.t('colorLabel')}</label><input type="color" id="new-gas-color" class="form-input color-input" value="#3b82f6"></div>
        `, () => {
            const name = document.getElementById('new-gas-name').value.trim();
            const nameUr = document.getElementById('new-gas-name-ur').value.trim();
            const price = parseFloat(document.getElementById('new-gas-price').value);
            const stock = parseFloat(document.getElementById('new-gas-stock').value) || 0;
            const threshold = parseFloat(document.getElementById('new-gas-threshold').value) || 50;
            const color = document.getElementById('new-gas-color').value;
            if (!name || !price) { Toast.show('error', Utils.t('invalidData')); return false; }
            State.gasTypes.push({ id: Utils.generateId(), name, nameUr, stock, price, threshold, color });
            Storage.saveState();
            Toast.show('success', Utils.t('itemAdded'));
            Station.render();
            Inventory.render();
            Dashboard.render();
            return true;
        });
    },
    showAddStockModal: () => {
        if (State.gasTypes.length === 0 && State.products.length === 0) {
            Toast.show('error', 'No items available to add stock');
            return;
        }
        const gasOptions = State.gasTypes.map(g => `<option value="gas_${g.id}">${Utils.escapeHtml(Utils.getName(g))} (Gas)</option>`).join('');
        const productOptions = State.products.map(p => `<option value="product_${p.id}">${Utils.escapeHtml(Utils.getName(p))} (Product)</option>`).join('');
        
        Modal.open(Utils.t('addStock'), `
            <div class="form-group">
                <label>${Utils.t('item')}</label>
                <select id="stock-item-select" class="form-select">
                    <option value="">-- ${Utils.t('item')} --</option>
                    ${gasOptions}
                    ${productOptions}
                </select>
            </div>
            <div class="form-group">
                <label>${Utils.t('quantity')}</label>
                <input type="number" id="stock-quantity" class="form-input" min="1" placeholder="${Utils.t('enterQuantity')}">
            </div>
            <div class="form-group">
                <label>${Utils.t('purchaseRate')} (${Utils.t('perKg')})</label>
                <input type="number" id="stock-rate" class="form-input" min="0" placeholder="${Utils.t('enterPurchaseRate')}">
            </div>
            <div class="form-group">
                <label>${Utils.t('supplier')}</label>
                <input type="text" id="stock-supplier" class="form-input" placeholder="${Utils.t('enterSupplierName')}">
            </div>
        `, () => {
            const itemSelect = document.getElementById('stock-item-select').value;
            const quantity = parseFloat(document.getElementById('stock-quantity').value);
            const rate = parseFloat(document.getElementById('stock-rate').value) || 0;
            const supplier = document.getElementById('stock-supplier').value.trim();
            
            if (!itemSelect || !quantity || quantity <= 0) {
                Toast.show('error', Utils.t('invalidData'));
                return false;
            }
            
            const [type, id] = itemSelect.split('_');
            const totalCost = quantity * rate;
            
            if (type === 'gas') {
                const gas = State.gasTypes.find(g => g.id === id);
                if (gas) {
                    gas.stock = (gas.stock || 0) + quantity;
                    // Record as refill transaction
                    State.transactions.push({
                        id: Utils.generateId(),
                        type: 'refill',
                        gasTypeId: id,
                        quantity,
                        purchaseRate: rate,
                        amount: totalCost,
                        supplier: supplier || 'N/A',
                        date: new Date().toISOString()
                    });
                }
            } else if (type === 'product') {
                const product = State.products.find(p => p.id === id);
                if (product) {
                    product.stock = (product.stock || 0) + quantity;
                }
            }
            
            Storage.saveState();
            Toast.show('success', Utils.t('stockRefilled'));
            Inventory.render();
            Station.render();
            Dashboard.render();
            return true;
        });
    }
};

const Transactions = {
    render: () => {
        Transactions.updateSummary();
        Transactions.renderTable();
    },
    updateSummary: () => {
        const filtered = State.filteredTransactions.length ? State.filteredTransactions : State.transactions;
        const revenue = filtered.filter(t => t.type !== 'refill').reduce((sum, t) => sum + (t.amount || 0), 0);
        const gasSold = filtered.filter(t => t.type === 'gas_sale').reduce((sum, t) => sum + (t.quantity || 0), 0);
        
        const revenueEl = document.getElementById('summary-revenue');
        const gasSoldEl = document.getElementById('summary-gas-sold');
        const transactionsEl = document.getElementById('summary-transactions');
        
        if (revenueEl) revenueEl.textContent = Utils.formatCurrency(revenue);
        if (gasSoldEl) gasSoldEl.textContent = `${Utils.formatNumber(gasSold)} ${CONFIG.UNIT}`;
        if (transactionsEl) transactionsEl.textContent = filtered.length;
    },
    renderTable: () => {
        const tbody = document.getElementById('transactions-body');
        if (!tbody) return;
        const data = State.filteredTransactions.length ? State.filteredTransactions : State.transactions;
        const start = (State.transactionPage - 1) * CONFIG.ITEMS_PER_PAGE;
        const pageData = data.slice().reverse().slice(start, start + CONFIG.ITEMS_PER_PAGE);
        
        tbody.innerHTML = pageData.map(t => {
            const gas = State.gasTypes.find(g => g.id === t.gasTypeId);
            const product = State.products.find(p => p.id === t.productId);
            const itemName = gas ? Utils.getName(gas) : product ? Utils.getName(product) : '-';
            const unit = (t.type === 'gas_sale' || t.type === 'refill') ? CONFIG.UNIT : '';
            return `<tr>
                <td>#${t.id.slice(-6)}</td>
                <td><span class="type-badge ${t.type}">${Utils.t(t.type)}</span></td>
                <td>${Utils.escapeHtml(itemName)}</td>
                <td>${t.quantity || 0} ${unit}</td>
                <td class="amount-cell">${Utils.formatCurrency(t.amount || 0)}</td>
                <td>${Utils.formatDate(t.date)}</td>
            </tr>`;
        }).join('') || `<tr><td colspan="6" class="empty-row">No transactions</td></tr>`;
        
        const totalPages = Math.ceil(data.length / CONFIG.ITEMS_PER_PAGE) || 1;
        const paginationInfo = document.getElementById('pagination-info');
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        
        if (paginationInfo) paginationInfo.textContent = `Page ${State.transactionPage} of ${totalPages}`;
        if (prevBtn) prevBtn.disabled = State.transactionPage <= 1;
        if (nextBtn) nextBtn.disabled = State.transactionPage >= totalPages;
    },
    applyFilters: () => {
        const dateFrom = document.getElementById('filter-date-from')?.value;
        const dateTo = document.getElementById('filter-date-to')?.value;
        const type = document.getElementById('filter-type')?.value;
        
        State.filteredTransactions = State.transactions.filter(t => {
            const tDate = new Date(t.date);
            if (dateFrom && tDate < new Date(dateFrom)) return false;
            if (dateTo && tDate > new Date(dateTo + 'T23:59:59')) return false;
            if (type && type !== 'all' && t.type !== type) return false;
            return true;
        });
        State.transactionPage = 1;
        Transactions.render();
    },
    clearFilters: () => {
        const dateFrom = document.getElementById('filter-date-from');
        const dateTo = document.getElementById('filter-date-to');
        const typeFilter = document.getElementById('filter-type');
        if (dateFrom) dateFrom.value = '';
        if (dateTo) dateTo.value = '';
        if (typeFilter) typeFilter.value = 'all';
        State.filteredTransactions = [];
        State.transactionPage = 1;
        Transactions.render();
    },
    exportCSV: () => {
        const data = State.filteredTransactions.length ? State.filteredTransactions : State.transactions;
        const headers = ['ID', 'Type', 'Item', 'Quantity', 'Amount', 'Date'];
        const rows = data.map(t => {
            const gas = State.gasTypes.find(g => g.id === t.gasTypeId);
            const product = State.products.find(p => p.id === t.productId);
            const itemName = gas?.name || product?.name || '-';
            return [t.id, t.type, itemName, t.quantity, t.amount, new Date(t.date).toISOString()];
        });
        const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        Toast.show('success', Utils.t('dataExported'));
    }
};

const Settings = {
    render: () => {
        document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.theme === State.settings.theme));
        document.querySelectorAll('.lang-option-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === State.settings.language));
        document.querySelectorAll('.role-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.role === State.settings.role));
    },
    init: () => {
        document.querySelectorAll('.theme-btn').forEach(btn => btn.addEventListener('click', () => Theme.apply(btn.dataset.theme)));
        document.querySelectorAll('.lang-option-btn').forEach(btn => btn.addEventListener('click', () => Language.apply(btn.dataset.lang)));
        document.querySelectorAll('.role-btn').forEach(btn => btn.addEventListener('click', () => {
            State.settings.role = btn.dataset.role;
            Storage.save(CONFIG.STORAGE_KEYS.SETTINGS, State.settings);
            RBAC.updateUI();
            Settings.render();
        }));
        document.getElementById('export-all-btn')?.addEventListener('click', Settings.exportAll);
        document.getElementById('import-data-btn')?.addEventListener('click', () => document.getElementById('import-file-input')?.click());
        document.getElementById('import-file-input')?.addEventListener('change', Settings.importData);
        document.getElementById('reset-data-btn')?.addEventListener('click', Settings.resetData);
    },
    exportAll: () => {
        const data = Storage.exportData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `gasflow_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        Toast.show('success', Utils.t('dataExported'));
    },
    importData: (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                Storage.importData(data);
                Toast.show('success', Utils.t('dataImported'));
                Navigation.refreshPage(State.currentPage);
            } catch (err) { Toast.show('error', Utils.t('invalidData')); }
        };
        reader.readAsText(file);
        e.target.value = '';
    },
    resetData: async () => {
        const confirmed = await Modal.confirm(Utils.t('resetAllData'), Utils.t('confirmReset'));
        if (!confirmed) return;
        Storage.resetData();
        Toast.show('success', Utils.t('dataReset'));
        Navigation.refreshPage(State.currentPage);
    }
};

const EventBindings = {
    init: () => {
        // Gas Station buttons
        document.getElementById('add-gas-type-btn')?.addEventListener('click', () => Inventory.showAddGasModal());
        document.getElementById('record-gas-sale-btn')?.addEventListener('click', () => {
            if (State.gasTypes.length === 0) { Toast.show('error', 'No gas types available'); return; }
            const options = State.gasTypes.map(g => `<option value="${g.id}">${Utils.getName(g)} (${g.stock || 0} ${CONFIG.UNIT})</option>`).join('');
            Modal.open(Utils.t('recordSale'), `
                <div class="form-group"><label>${Utils.t('selectGasType')}</label><select id="quick-gas-select" class="form-select">${options}</select></div>
                <div class="form-group"><label>${Utils.t('quantity')}</label><input type="number" id="quick-gas-qty" class="form-input" min="0.1" step="0.1" placeholder="${Utils.t('enterQuantity')}"></div>
                <div class="form-group"><label>${Utils.t('customer')}</label><input type="text" id="quick-gas-customer" class="form-input" placeholder="${Utils.t('enterCustomerName')}"></div>
                <div class="form-group total-display"><label>${Utils.t('total')}</label><div id="quick-gas-total" class="total-value">${Utils.formatCurrency(0)}</div></div>
                <div class="form-group"><label>${Utils.t('paymentStatus')}</label>
                    <select id="quick-gas-payment" class="form-select">
                        <option value="paid">${Utils.t('paid')}</option>
                        <option value="unpaid">${Utils.t('unpaid')}</option>
                        <option value="partial">${Utils.t('partial')}</option>
                    </select>
                </div>
                <div class="form-group" id="quick-received-group" style="display:none;">
                    <label>${Utils.t('receivedAmount')}</label>
                    <input type="number" id="quick-gas-received" class="form-input" min="0" placeholder="0">
                </div>
            `, () => {
                const gasId = document.getElementById('quick-gas-select').value;
                const gas = State.gasTypes.find(g => g.id === gasId);
                const quantity = parseFloat(document.getElementById('quick-gas-qty').value);
                const customer = document.getElementById('quick-gas-customer').value.trim();
                const paymentStatus = document.getElementById('quick-gas-payment').value;
                const totalAmount = quantity * (gas?.price || 0);
                let receivedAmount = totalAmount;
                
                if (paymentStatus === 'unpaid') receivedAmount = 0;
                else if (paymentStatus === 'partial') receivedAmount = parseFloat(document.getElementById('quick-gas-received').value) || 0;
                
                if (!gas || !quantity || quantity <= 0 || quantity > (gas.stock || 0)) { Toast.show('error', Utils.t('invalidData')); return false; }
                gas.stock = (gas.stock || 0) - quantity;
                State.transactions.push({ 
                    id: Utils.generateId(), type: 'gas_sale', gasTypeId: gasId, quantity, 
                    pricePerKg: gas.price, amount: totalAmount, 
                    receivedAmount, pendingAmount: totalAmount - receivedAmount,
                    paymentStatus, customer, date: new Date().toISOString() 
                });
                Storage.saveState();
                Toast.show('success', Utils.t('saleRecorded'));
                Station.render();
                Dashboard.render();
                return true;
            });
            // Add event listeners
            setTimeout(() => {
                const gasSelect = document.getElementById('quick-gas-select');
                const qtyInput = document.getElementById('quick-gas-qty');
                const paymentSelect = document.getElementById('quick-gas-payment');
                const receivedGroup = document.getElementById('quick-received-group');
                
                const updateTotal = () => {
                    const gas = State.gasTypes.find(g => g.id === gasSelect?.value);
                    const total = (parseFloat(qtyInput?.value) || 0) * (gas?.price || 0);
                    const totalEl = document.getElementById('quick-gas-total');
                    if (totalEl) totalEl.textContent = Utils.formatCurrency(total);
                };
                
                gasSelect?.addEventListener('change', updateTotal);
                qtyInput?.addEventListener('input', updateTotal);
                paymentSelect?.addEventListener('change', () => {
                    if (receivedGroup) receivedGroup.style.display = paymentSelect.value === 'partial' ? 'block' : 'none';
                });
            }, 100);
        });
        document.getElementById('refill-stock-btn')?.addEventListener('click', () => {
            if (State.gasTypes.length === 0) { Toast.show('error', 'No gas types available'); return; }
            const options = State.gasTypes.map(g => `<option value="${g.id}">${Utils.getName(g)} (${g.stock || 0} ${CONFIG.UNIT})</option>`).join('');
            Modal.open(Utils.t('refillStock'), `
                <div class="form-group"><label>${Utils.t('selectGasType')}</label><select id="refill-gas-select" class="form-select">${options}</select></div>
                <div class="form-group"><label>${Utils.t('quantity')}</label><input type="number" id="refill-gas-qty" class="form-input" min="1" step="0.1" placeholder="${Utils.t('enterQuantity')}"></div>
                <div class="form-group"><label>${Utils.t('purchaseRate')} <small>(${Utils.t('perKg')})</small></label><input type="number" id="refill-gas-rate" class="form-input" min="1" placeholder="${Utils.t('enterPurchaseRate')}"></div>
                <div class="form-group"><label>${Utils.t('supplier')}</label><input type="text" id="refill-gas-supplier" class="form-input" placeholder="${Utils.t('enterSupplierName')}"></div>
                <div class="form-group total-display purchase-total"><label>${Utils.t('totalPurchaseCost')}</label><div id="refill-gas-total" class="total-value purchase">${Utils.formatCurrency(0)}</div></div>
            `, () => {
                const gasId = document.getElementById('refill-gas-select').value;
                const gas = State.gasTypes.find(g => g.id === gasId);
                const quantity = parseFloat(document.getElementById('refill-gas-qty').value);
                const purchaseRate = parseFloat(document.getElementById('refill-gas-rate').value) || 0;
                const supplier = document.getElementById('refill-gas-supplier').value.trim();
                const totalCost = quantity * purchaseRate;
                if (!gas || !quantity || quantity <= 0) { Toast.show('error', Utils.t('invalidData')); return false; }
                gas.stock = (gas.stock || 0) + quantity;
                State.transactions.push({ id: Utils.generateId(), type: 'refill', gasTypeId: gasId, quantity, purchaseRate, amount: totalCost, supplier, date: new Date().toISOString() });
                Storage.saveState();
                Toast.show('success', Utils.t('stockRefilled'));
                Station.render();
                Dashboard.render();
                return true;
            });
            // Add event listeners for total calculation
            setTimeout(() => {
                const qtyInput = document.getElementById('refill-gas-qty');
                const rateInput = document.getElementById('refill-gas-rate');
                const updateTotal = () => {
                    const total = (parseFloat(qtyInput?.value) || 0) * (parseFloat(rateInput?.value) || 0);
                    const totalEl = document.getElementById('refill-gas-total');
                    if (totalEl) totalEl.textContent = Utils.formatCurrency(total);
                };
                qtyInput?.addEventListener('input', updateTotal);
                rateInput?.addEventListener('input', updateTotal);
            }, 100);
        });

        // Shop buttons
        document.getElementById('add-product-btn')?.addEventListener('click', () => Shop.showAddModal());
        document.getElementById('record-shop-sale-btn')?.addEventListener('click', () => {
            if (State.products.length === 0) { Toast.show('error', 'No products available'); return; }
            const options = State.products.map(p => `<option value="${p.id}">${Utils.getName(p)} (${p.stock || 0})</option>`).join('');
            Modal.open(Utils.t('recordSale'), `
                <div class="form-group"><label>${Utils.t('selectProduct')}</label><select id="quick-product-select" class="form-select">${options}</select></div>
                <div class="form-group"><label>${Utils.t('quantity')}</label><input type="number" id="quick-product-qty" class="form-input" min="1" value="1"></div>
                <div class="form-group total-display"><label>${Utils.t('total')}</label><div id="quick-product-total" class="total-value">${Utils.formatCurrency(0)}</div></div>
            `, () => {
                const productId = document.getElementById('quick-product-select').value;
                const product = State.products.find(p => p.id === productId);
                const quantity = parseInt(document.getElementById('quick-product-qty').value);
                if (!product || !quantity || quantity <= 0 || quantity > (product.stock || 0)) { Toast.show('error', Utils.t('invalidData')); return false; }
                product.stock = (product.stock || 0) - quantity;
                const totalAmount = quantity * product.price;
                State.transactions.push({ 
                    id: Utils.generateId(), type: 'shop_sale', productId, quantity, 
                    pricePerUnit: product.price, amount: totalAmount,
                    receivedAmount: totalAmount, pendingAmount: 0, paymentStatus: 'paid',
                    date: new Date().toISOString() 
                });
                Storage.saveState();
                Toast.show('success', Utils.t('saleRecorded'));
                Shop.render();
                Dashboard.render();
                return true;
            });
            // Add event listeners for total
            setTimeout(() => {
                const productSelect = document.getElementById('quick-product-select');
                const qtyInput = document.getElementById('quick-product-qty');
                
                const updateTotal = () => {
                    const product = State.products.find(p => p.id === productSelect?.value);
                    const total = (parseInt(qtyInput?.value) || 0) * (product?.price || 0);
                    const totalEl = document.getElementById('quick-product-total');
                    if (totalEl) totalEl.textContent = Utils.formatCurrency(total);
                };
                
                productSelect?.addEventListener('change', updateTotal);
                qtyInput?.addEventListener('input', updateTotal);
                updateTotal(); // Initial calculation
            }, 100);
        });

        // Inventory buttons
        document.getElementById('add-stock-btn')?.addEventListener('click', () => Inventory.showAddStockModal());

        // Transaction filters & pagination
        document.getElementById('apply-filters-btn')?.addEventListener('click', () => Transactions.applyFilters());
        document.getElementById('clear-filters-btn')?.addEventListener('click', () => Transactions.clearFilters());
        document.getElementById('export-csv-btn')?.addEventListener('click', () => Transactions.exportCSV());
        document.getElementById('prev-page')?.addEventListener('click', () => { if (State.transactionPage > 1) { State.transactionPage--; Transactions.renderTable(); } });
        document.getElementById('next-page')?.addEventListener('click', () => { State.transactionPage++; Transactions.renderTable(); });
        
        // Search
        document.getElementById('transaction-search')?.addEventListener('input', Utils.debounce((e) => {
            const query = e.target.value.toLowerCase();
            if (!query) { State.filteredTransactions = []; }
            else {
                State.filteredTransactions = State.transactions.filter(t => {
                    const gas = State.gasTypes.find(g => g.id === t.gasTypeId);
                    const product = State.products.find(p => p.id === t.productId);
                    const itemName = gas?.name || product?.name || '';
                    return itemName.toLowerCase().includes(query) || t.type.includes(query) || t.id.includes(query);
                });
            }
            State.transactionPage = 1;
            Transactions.render();
        }, 300));
    }
};

// Receipt Module
const Receipt = {
    generate: (transaction) => {
        const isGasSale = transaction.type === 'gas_sale';
        const isShopSale = transaction.type === 'shop_sale';
        const isRefill = transaction.type === 'refill';
        
        let itemName = '-';
        let itemDetails = '';
        
        if (isGasSale || isRefill) {
            const gas = State.gasTypes.find(g => g.id === transaction.gasTypeId);
            itemName = gas ? Utils.getName(gas) : '-';
            itemDetails = `${transaction.quantity} ${CONFIG.UNIT} × ${Utils.formatCurrency(transaction.pricePerKg || transaction.purchaseRate || 0)}`;
        } else if (isShopSale) {
            const product = State.products.find(p => p.id === transaction.productId);
            itemName = product ? Utils.getName(product) : '-';
            itemDetails = `${transaction.quantity} × ${Utils.formatCurrency(transaction.pricePerUnit || 0)}`;
        }
        
        const receiptType = isRefill ? 'PURCHASE' : 'SALE';
        const paymentStatus = transaction.paymentStatus || 'paid';
        const received = transaction.receivedAmount !== undefined ? transaction.receivedAmount : transaction.amount;
        const pending = transaction.pendingAmount || 0;
        
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>${Utils.t('receipt')} - #${transaction.id.slice(-6)}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Courier New', monospace; 
            padding: 20px; 
            max-width: 320px; 
            margin: 0 auto;
            background: #fff;
            color: #000;
        }
        .receipt { 
            border: 2px dashed #333; 
            padding: 20px;
            background: #fff;
        }
        .header { text-align: center; margin-bottom: 15px; border-bottom: 1px dashed #333; padding-bottom: 15px; }
        .logo-text { 
            font-size: 24px; 
            font-weight: bold; 
            background: linear-gradient(135deg, #00d4ff, #7c3aed);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .tagline { font-size: 11px; color: #666; margin-top: 5px; }
        .receipt-type { 
            display: inline-block;
            padding: 4px 12px; 
            background: ${isRefill ? '#f59e0b' : '#10b981'}; 
            color: white; 
            border-radius: 4px;
            font-size: 12px;
            font-weight: bold;
            margin-top: 10px;
        }
        .info { margin: 15px 0; font-size: 12px; }
        .info-row { display: flex; justify-content: space-between; margin: 5px 0; }
        .divider { border-top: 1px dashed #333; margin: 15px 0; }
        .items { margin: 15px 0; }
        .item { margin: 10px 0; }
        .item-name { font-weight: bold; font-size: 14px; }
        .item-details { font-size: 12px; color: #666; }
        .totals { margin: 15px 0; }
        .total-row { display: flex; justify-content: space-between; margin: 8px 0; font-size: 13px; }
        .total-row.grand { font-size: 18px; font-weight: bold; border-top: 2px solid #333; padding-top: 10px; margin-top: 10px; }
        .total-row.received { color: #10b981; }
        .total-row.pending { color: #ef4444; }
        .payment-status { 
            text-align: center; 
            padding: 8px; 
            margin: 10px 0;
            border-radius: 4px;
            font-weight: bold;
            font-size: 12px;
        }
        .status-paid { background: #d1fae5; color: #059669; }
        .status-unpaid { background: #fee2e2; color: #dc2626; }
        .status-partial { background: #fef3c7; color: #d97706; }
        .footer { text-align: center; margin-top: 20px; font-size: 11px; color: #666; }
        .footer p { margin: 5px 0; }
        .barcode { 
            text-align: center; 
            font-family: 'Libre Barcode 39', cursive;
            font-size: 40px;
            margin: 15px 0;
            letter-spacing: 5px;
        }
        .qr-placeholder {
            width: 80px;
            height: 80px;
            margin: 10px auto;
            border: 2px solid #333;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
        }
        @media print {
            body { padding: 0; }
            .receipt { border: none; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>
    <div class="receipt">
        <div class="header">
            <div class="logo-text">⛽ GasFlow Pro</div>
            <div class="tagline">${Utils.t('businessTagline')}</div>
            <div class="receipt-type">${receiptType} ${Utils.t('receipt').toUpperCase()}</div>
        </div>
        
        <div class="info">
            <div class="info-row"><span>${Utils.t('receiptNo')}:</span><span>#${transaction.id.slice(-6).toUpperCase()}</span></div>
            <div class="info-row"><span>${Utils.t('dateTime')}:</span><span>${Utils.formatDate(transaction.date)}</span></div>
            ${transaction.customer ? `<div class="info-row"><span>${Utils.t('customer')}:</span><span>${Utils.escapeHtml(transaction.customer)}</span></div>` : ''}
            ${transaction.supplier ? `<div class="info-row"><span>${Utils.t('supplier')}:</span><span>${Utils.escapeHtml(transaction.supplier)}</span></div>` : ''}
        </div>
        
        <div class="divider"></div>
        
        <div class="items">
            <div class="item">
                <div class="item-name">${Utils.escapeHtml(itemName)}</div>
                <div class="item-details">${itemDetails}</div>
            </div>
        </div>
        
        <div class="divider"></div>
        
        <div class="totals">
            <div class="total-row"><span>${Utils.t('subtotal')}:</span><span>${Utils.formatCurrency(transaction.amount || 0)}</span></div>
            ${!isRefill ? `
            <div class="total-row received"><span>${Utils.t('receivedAmount')}:</span><span>${Utils.formatCurrency(received)}</span></div>
            ${pending > 0 ? `<div class="total-row pending"><span>${Utils.t('pendingAmount')}:</span><span>${Utils.formatCurrency(pending)}</span></div>` : ''}
            ` : ''}
            <div class="total-row grand"><span>${Utils.t('total')}:</span><span>${Utils.formatCurrency(transaction.amount || 0)}</span></div>
        </div>
        
        ${!isRefill ? `
        <div class="payment-status status-${paymentStatus}">
            ${Utils.t('paymentStatus')}: ${Utils.t(paymentStatus).toUpperCase()}
        </div>
        ` : ''}
        
        <div class="divider"></div>
        
        <div class="footer">
            <p>━━━━━━━━━━━━━━━━━━━━</p>
            <p><strong>${Utils.t('thankYou')}</strong></p>
            <p>━━━━━━━━━━━━━━━━━━━━</p>
            <p style="margin-top: 10px;">📞 0300-1234567</p>
            <p>📍 Main Road, City</p>
        </div>
    </div>
    
    <div class="no-print" style="text-align: center; margin-top: 20px;">
        <button onclick="window.print()" style="padding: 10px 30px; font-size: 16px; cursor: pointer; background: #7c3aed; color: white; border: none; border-radius: 8px;">
            🖨️ ${Utils.t('printReceipt')}
        </button>
        <button onclick="window.close()" style="padding: 10px 30px; font-size: 16px; cursor: pointer; background: #666; color: white; border: none; border-radius: 8px; margin-left: 10px;">
            ✕ Close
        </button>
    </div>
</body>
</html>`;
    },
    
    print: (transactionId) => {
        const transaction = State.transactions.find(t => t.id === transactionId);
        if (!transaction) {
            Toast.show('error', 'Transaction not found');
            return;
        }
        
        const receiptHtml = Receipt.generate(transaction);
        const printWindow = window.open('', '_blank', 'width=400,height=600');
        if (printWindow) {
            printWindow.document.write(receiptHtml);
            printWindow.document.close();
        } else {
            Toast.show('error', 'Please allow popups to print receipt');
        }
    }
};

const App = {
    init: () => {
        Storage.loadState();
        Toast.init();
        Modal.init();
        Theme.init();
        Language.init();
        Navigation.init();
        Settings.init();
        EventBindings.init();
        RBAC.updateUI();
        
        // Make modules globally accessible for onclick handlers
        window.Receipt = Receipt;
        window.Station = Station;
        window.Shop = Shop;
        window.Inventory = Inventory;
        
        // Sync sidebar and header search bars
        const globalSearch = document.getElementById('global-search');
        const sidebarSearch = document.getElementById('sidebar-search');
        if (globalSearch && sidebarSearch) {
            globalSearch.addEventListener('input', (e) => { sidebarSearch.value = e.target.value; });
            sidebarSearch.addEventListener('input', (e) => { globalSearch.value = e.target.value; });
        }
        
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            const app = document.getElementById('app');
            if (loadingScreen) loadingScreen.classList.add('fade-out');
            if (app) app.classList.remove('hidden');
        }, 800);
        
        console.log('GasFlow Pro initialized!');
    }
};

document.addEventListener('DOMContentLoaded', App.init);
