const tokenKey = 'webcar_admin_token';

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => [...document.querySelectorAll(selector)];
const getToken = () => localStorage.getItem(tokenKey);

async function api(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: getToken() ? `Bearer ${getToken()}` : '',
    },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function renderProducts(items) {
  qs('#adminProducts').innerHTML = items.map((item) => `
    <div class="data-item">
      <strong>${item.name}</strong>
      <span>${item.brand} • ${item.category} • ${new Intl.NumberFormat('vi-VN').format(item.price)} VND</span>
      <span>Tồn kho: ${item.stock}</span>
      <div class="data-item-actions">
        <button class="btn" onclick='editProduct(${JSON.stringify(JSON.stringify(item))})'>Sửa</button>
        <button class="btn btn-secondary" onclick="deleteProduct('${item._id}')">Xóa</button>
      </div>
    </div>
  `).join('');
}

function renderPosts(items) {
  qs('#adminPosts').innerHTML = items.map((item) => `
    <div class="data-item">
      <strong>${item.title}</strong>
      <span>${item.excerpt}</span>
      <div class="data-item-actions">
        <button class="btn" onclick='editPost(${JSON.stringify(JSON.stringify(item))})'>Sửa</button>
        <button class="btn btn-secondary" onclick="deletePost('${item._id}')">Xóa</button>
      </div>
    </div>
  `).join('');
}

function renderContacts(items) {
  qs('#adminContacts').innerHTML = items.map((item) => `
    <div class="data-item">
      <strong>${item.fullName}</strong>
      <span>${item.email} • ${item.phone}</span>
      <p>${item.message}</p>
      <small>${new Date(item.createdAt).toLocaleString('vi-VN')}</small>
    </div>
  `).join('');
}

async function loadAdminData() {
  const [products, posts, contacts] = await Promise.all([
    api('/api/products?limit=50'),
    api('/api/posts'),
    getToken() ? api('/api/contacts') : Promise.resolve([]),
  ]);

  renderProducts(products.items);
  renderPosts(posts);
  renderContacts(contacts);
}

qs('#loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const payload = Object.fromEntries(new FormData(event.target).entries());
    const data = await api('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    localStorage.setItem(tokenKey, data.token);
    qs('#loginMessage').textContent = data.message;
    loadAdminData();
  } catch (error) {
    qs('#loginMessage').textContent = error.message;
  }
});

qs('#logoutBtn').addEventListener('click', () => {
  localStorage.removeItem(tokenKey);
  qs('#loginMessage').textContent = 'Đã đăng xuất.';
});

qsa('.tab-btn').forEach((button) => {
  button.addEventListener('click', () => {
    qsa('.tab-btn').forEach((item) => item.classList.remove('active'));
    qsa('.tab-panel').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    qs(`#${button.dataset.tab}`).classList.add('active');
  });
});

qs('#productForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  formData.set('featured', form.querySelector('[name="featured"]').checked);

  const id = formData.get('id');
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/products/${id}` : '/api/products';

  await api(url, { method, body: formData });
  form.reset();
  loadAdminData();
});

qs('#postForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const id = formData.get('id');
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/posts/${id}` : '/api/posts';

  await api(url, { method, body: formData });
  event.target.reset();
  loadAdminData();
});

qs('#resetProductForm').addEventListener('click', () => qs('#productForm').reset());
qs('#resetPostForm').addEventListener('click', () => qs('#postForm').reset());

window.editProduct = (raw) => {
  const item = JSON.parse(raw);
  const form = qs('#productForm');
  Object.entries({
    id: item._id,
    name: item.name,
    brand: item.brand,
    category: item.category,
    price: item.price,
    stock: item.stock,
    engine: item.specifications?.engine || '',
    power: item.specifications?.power || '',
    fuelCapacity: item.specifications?.fuelCapacity || '',
    weight: item.specifications?.weight || '',
    colors: (item.specifications?.colors || []).join(', '),
    description: item.description,
  }).forEach(([key, value]) => {
    const field = form.querySelector(`[name="${key}"]`);
    if (field) field.value = value;
  });
  form.querySelector('[name="featured"]').checked = item.featured;
};

window.editPost = (raw) => {
  const item = JSON.parse(raw);
  const form = qs('#postForm');
  form.querySelector('[name="id"]').value = item._id;
  form.querySelector('[name="title"]').value = item.title;
  form.querySelector('[name="excerpt"]').value = item.excerpt;
  form.querySelector('[name="content"]').value = item.content;
};

window.deleteProduct = async (id) => {
  await api(`/api/products/${id}`, { method: 'DELETE' });
  loadAdminData();
};

window.deletePost = async (id) => {
  await api(`/api/posts/${id}`, { method: 'DELETE' });
  loadAdminData();
};

loadAdminData().catch(() => {
  qs('#loginMessage').textContent = 'Đăng nhập để tải đầy đủ dữ liệu admin.';
});
