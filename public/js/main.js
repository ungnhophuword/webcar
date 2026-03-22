const formatCurrency = (value) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value || 0);

const state = {
  page: 1,
  limit: 6,
  filters: {},
};

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function productCard(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="content">
        <div class="meta">${product.brand} • ${product.category}</div>
        <h3>${product.name}</h3>
        <p class="price">${formatCurrency(product.price)}</p>
        <p>${product.description.slice(0, 100)}...</p>
        <button class="btn" onclick="showProductDetail('${product.slug}')">Xem chi tiết</button>
      </div>
    </article>
  `;
}

function postCard(post) {
  return `
    <article class="post-card">
      <img src="${post.image}" alt="${post.title}" />
      <div class="content">
        <div class="meta">${new Date(post.publishedAt).toLocaleDateString('vi-VN')}</div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
      </div>
    </article>
  `;
}

async function loadProducts(page = 1) {
  state.page = page;
  const params = new URLSearchParams({ page, limit: state.limit, ...state.filters });
  const data = await fetchJson(`/api/products?${params.toString()}`);
  document.getElementById('productList').innerHTML = data.items.map(productCard).join('') || '<p>Chưa có sản phẩm.</p>';

  document.getElementById('pagination').innerHTML = Array.from({ length: data.pagination.totalPages || 1 }, (_, index) => {
    const pageNumber = index + 1;
    return `<button onclick="loadProducts(${pageNumber})">${pageNumber}</button>`;
  }).join('');

  if (data.items[0]) showProductDetail(data.items[0].slug);
}

async function showProductDetail(slug) {
  const product = await fetchJson(`/api/products/${slug}`);
  document.getElementById('productDetail').innerHTML = `
    <div class="detail-grid">
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <div class="meta">${product.brand} • ${product.category}</div>
        <h3>${product.name}</h3>
        <p class="price">${formatCurrency(product.price)}</p>
        <p>${product.description}</p>
        <div class="specs">
          <div class="spec-item"><strong>Động cơ</strong><br/>${product.specifications.engine || 'Đang cập nhật'}</div>
          <div class="spec-item"><strong>Công suất</strong><br/>${product.specifications.power || 'Đang cập nhật'}</div>
          <div class="spec-item"><strong>Bình xăng</strong><br/>${product.specifications.fuelCapacity || 'Đang cập nhật'}</div>
          <div class="spec-item"><strong>Khối lượng</strong><br/>${product.specifications.weight || 'Đang cập nhật'}</div>
          <div class="spec-item"><strong>Màu sắc</strong><br/>${(product.specifications.colors || []).join(', ') || 'Đang cập nhật'}</div>
          <div class="spec-item"><strong>Tồn kho</strong><br/>${product.stock}</div>
        </div>
      </div>
    </div>
  `;
}

async function loadPosts() {
  const posts = await fetchJson('/api/posts');
  document.getElementById('postList').innerHTML = posts.map(postCard).join('') || '<p>Chưa có bài viết.</p>';
}

document.getElementById('searchBtn').addEventListener('click', () => {
  state.filters = {
    keyword: document.getElementById('keyword').value,
    category: document.getElementById('category').value,
    minPrice: document.getElementById('minPrice').value,
    maxPrice: document.getElementById('maxPrice').value,
  };
  loadProducts(1);
});

document.getElementById('contactForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = Object.fromEntries(new FormData(event.target).entries());
  const messageNode = document.getElementById('contactMessage');

  try {
    const response = await fetchJson('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    messageNode.textContent = response.message;
    event.target.reset();
  } catch (error) {
    messageNode.textContent = error.message;
  }
});

loadProducts();
loadPosts();
window.showProductDetail = showProductDetail;
window.loadProducts = loadProducts;
