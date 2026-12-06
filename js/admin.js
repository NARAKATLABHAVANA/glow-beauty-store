(() => {
  const CATALOG_KEY = 'glow_beauty_admin_products';
  const ORDERS_KEY = 'glow_beauty_demo_orders';

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, character =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

  const readOrders = () => {
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    } catch (_) {
      return [];
    }
  };

  const saveCatalog = (list) => {
    const normalized = normalizeProductCatalog(list);
    localStorage.setItem(CATALOG_KEY, JSON.stringify(normalized));
    productsData = normalized;
    render();
  };

  function render() {
    const products = productsData;
    const orders = readOrders();
    const categories = new Set(products.map(product => product.category));
    const query = document.getElementById('productSearch').value.trim().toLowerCase();
    const filtered = products.filter(product =>
      `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query));

    document.getElementById('productStat').textContent = products.length;
    document.getElementById('orderStat').textContent = orders.length;
    document.getElementById('salesStat').textContent =
      '₹' + orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0).toLocaleString('en-IN');
    document.getElementById('categoryStat').textContent = categories.size;
    document.getElementById('productCountLabel').textContent =
      `Showing ${filtered.length} of ${products.length}`;

    document.getElementById('productTableBody').innerHTML = filtered.map(product => `
      <tr>
        <td>
          <div class="product-cell">
            <img src="${escapeHtml(product.image)}" alt="">
            <span><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.brand)}</small></span>
          </div>
        </td>
        <td><span class="category-pill">${escapeHtml(product.category)}</span></td>
        <td>₹${Number(product.price).toLocaleString('en-IN')}</td>
        <td>${Number(product.stock) || 0}</td>
        <td>★ ${escapeHtml(product.rating)}</td>
        <td>
          <button class="action-btn" data-edit="${escapeHtml(product.id)}" type="button">Edit price / stock</button>
          <button class="action-btn delete" data-delete="${escapeHtml(product.id)}" type="button">Delete</button>
        </td>
      </tr>
    `).join('') || '<tr><td class="empty-row" colspan="6">No products match that search.</td></tr>';

    document.getElementById('orderTableBody').innerHTML = orders.map(order => `
      <tr>
        <td><strong>${escapeHtml(order.id)}</strong></td>
        <td>${(order.items || []).reduce((count, item) => count + (Number(item.quantity) || 0), 0)} item(s)</td>
        <td>₹${Number(order.total || 0).toLocaleString('en-IN')}</td>
        <td>${escapeHtml(order.paymentMethod || 'Demo')}</td>
        <td><span class="status-pill">${escapeHtml(order.status || 'Placed (Demo)')}</span></td>
      </tr>
    `).join('') || '<tr><td class="empty-row" colspan="5">No demo orders yet. Place a demo order from the store checkout.</td></tr>';
  }

  document.getElementById('productSearch').addEventListener('input', render);
  document.getElementById('showAddProduct').addEventListener('click', () =>
    document.getElementById('addProductForm').classList.toggle('hidden'));

  document.getElementById('addProductForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('newProductName').value.trim();
    const brand = document.getElementById('newProductBrand').value.trim();
    const category = document.getElementById('newProductCategory').value;
    const price = Number(document.getElementById('newProductPrice').value);
    const stock = Number(document.getElementById('newProductStock').value);

    if (!name || !brand || !Number.isFinite(price) || price <= 0 ||
      !Number.isFinite(stock) || stock < 0) return;

    const template = productsData.find(product => product.category === category) || productsData[0];
    const item = {
      id: `prod-admin-${Date.now()}`,
      name,
      brand,
      category,
      price,
      originalPrice: price,
      discount: '',
      rating: 4.5,
      reviewsCount: 0,
      stock,
      tag: 'Admin Added',
      image: template.image,
      imageUrls: [],
      description: `${name} from ${brand}.`
    };

    saveCatalog([...productsData, item]);
    event.target.reset();
    document.getElementById('newProductStock').value = '10';
    event.target.classList.add('hidden');
  });

  document.getElementById('productTableBody').addEventListener('click', (event) => {
    const edit = event.target.closest('[data-edit]');
    const remove = event.target.closest('[data-delete]');

    if (edit) {
      const id = edit.dataset.edit;
      const product = productsData.find(item => item.id === id);
      const price = Number(prompt(`Enter new price for ${product.name}`, product.price));
      const stock = Number(prompt(`Enter available stock for ${product.name}`, product.stock));

      if (Number.isFinite(price) && price > 0 &&
        Number.isFinite(stock) && stock >= 0) {
        saveCatalog(productsData.map(item => item.id === id
          ? { ...item, price, stock, originalPrice: Math.max(price, item.originalPrice || price) }
          : item));
      }
    }

    if (remove) {
      const id = remove.dataset.delete;
      if (confirm('Delete this demo product from this browser catalog?')) {
        saveCatalog(productsData.filter(item => item.id !== id));
      }
    }
  });

  document.querySelectorAll('.admin-nav').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.admin-nav').forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  render();
})();
