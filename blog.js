(() => {
  const ADMIN_KEY = 'ingsas2025';
  const STORAGE_KEY = 'blog_posts';

  const list = document.getElementById('listaBlogs');
  const btnCrear = document.getElementById('btnCrear');
  const modal = document.getElementById('modalBlog');
  const modalBox = modal?.querySelector('.modal-box');
  const viewModal = document.getElementById('viewModal');
  const viewBox = viewModal?.querySelector('.view-box');
  const viewClose = viewModal?.querySelector('.view-close');
  const viewImage = document.getElementById('viewImage');
  const viewTitle = document.getElementById('viewTitle');
  const viewDesc = document.getElementById('viewDesc');
  const btnCerrar = modal?.querySelector('.modal-close');
  const btnCancelar = modal?.querySelector('.btn-cancelar');
  const btnGuardar = modal?.querySelector('.btn-guardar');
  const btnEliminar = modal?.querySelector('.btn-accion');
  const inputId = document.getElementById('blogId');
  const inputTitulo = document.getElementById('tituloBlog');
  const inputImagen = document.getElementById('imagenBlog');
  const inputDescripcion = document.getElementById('descripcionBlog');
  const inputClave = document.getElementById('passwordBlog');

  let blogs = [];

  function cargarBlogs() {
    try {
      blogs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (err) {
      blogs = [];
    }
  }

  function guardarBlogs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  }

  function limpiarModal() {
    inputId.value = '';
    inputTitulo.value = '';
    inputImagen.value = '';
    inputDescripcion.value = '';
    inputClave.value = '';
    btnEliminar.style.display = 'none';
  }

  function abrirModal(modo, data) {
    if (!modal) return;
    limpiarModal();
    if (modo === 'edit' && data) {
      inputId.value = data.id;
      inputTitulo.value = data.titulo;
      inputImagen.value = data.imagen;
      inputDescripcion.value = data.descripcion;
      btnEliminar.style.display = 'inline-block';
      document.getElementById('modalTitulo').textContent = 'Editar Blog';
    } else {
      document.getElementById('modalTitulo').textContent = 'Crear Blog';
    }
    modal.classList.add('active');
  }

  function cerrarModal() {
    modal?.classList.remove('active');
  }

  function validarClave(valor) {
    return (valor || '').trim() === ADMIN_KEY;
  }

  function renderBlogs() {
    if (!list) return;
    list.innerHTML = '';
    if (!blogs.length) {
      const empty = document.createElement('p');
      empty.textContent = 'Aún no hay publicaciones. Usa + para crear una nueva.';
      list.appendChild(empty);
      return;
    }
    blogs.forEach((blog) => {
      const card = document.createElement('div');
      card.className = 'blog-card';
      card.innerHTML = `
        <div class="blog-image">
          <img src="${blog.imagen || 'img/benner-blog.png'}" alt="${blog.titulo || 'Entrada de blog'}">
        </div>
        <div class="blog-body">
          <h3>${blog.titulo}</h3>
          <p>${blog.descripcion}</p>
          <div class="blog-actions">
            <button class="btn-ver" type="button">Ver blog</button>
            <button class="btn-editar" type="button">Editar</button>
            <button class="btn-eliminar" type="button">Eliminar</button>
          </div>
        </div>
      `;
      card.querySelector('.btn-ver').addEventListener('click', () => {
        viewImage.src = blog.imagen || 'img/benner-blog.png';
        viewTitle.textContent = blog.titulo;
        viewDesc.textContent = blog.descripcion;
        viewModal?.classList.add('active');
      });
      card.querySelector('.btn-editar').addEventListener('click', () => {
        const clave = prompt('Clave para editar:');
        if (!validarClave(clave)) return alert('Clave incorrecta.');
        abrirModal('edit', blog);
      });
      card.querySelector('.btn-eliminar').addEventListener('click', () => {
        const clave = prompt('Clave para eliminar:');
        if (!validarClave(clave)) return alert('Clave incorrecta.');
        const confirmar = confirm('¿Eliminar este blog?');
        if (!confirmar) return;
        blogs = blogs.filter((b) => b.id !== blog.id);
        guardarBlogs();
        renderBlogs();
      });
      list.appendChild(card);
    });
  }

  function handleCrearClick() {
    const clave = prompt('Clave para crear:');
    if (!validarClave(clave)) return alert('Clave incorrecta.');
    abrirModal('create');
  }

  function handleGuardar() {
    if (!validarClave(inputClave.value)) {
      alert('Clave incorrecta.');
      return;
    }
    const titulo = inputTitulo.value.trim();
    const descripcion = inputDescripcion.value.trim();
    if (!titulo || !descripcion) {
      alert('Completa título e imagen/descripcion.');
      return;
    }

    const existingId = inputId.value.trim();
    const existing = existingId ? blogs.find((b) => b.id === existingId) : null;
    const file = inputImagen.files?.[0];

    const saveWithImage = (imagenFinal) => {
      if (existingId) {
        blogs = blogs.map((b) =>
          b.id === existingId ? { ...b, titulo, imagen: imagenFinal, descripcion } : b
        );
      } else {
        blogs.push({
          id: Date.now().toString(),
          titulo,
          imagen: imagenFinal,
          descripcion,
        });
      }
      guardarBlogs();
      renderBlogs();
      cerrarModal();
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => saveWithImage(reader.result);
      reader.onerror = () => alert('No se pudo leer la imagen.');
      reader.readAsDataURL(file);
    } else {
      if (!existing) {
        alert('Selecciona una imagen.');
        return;
      }
      saveWithImage(existing.imagen);
    }
  }

  function handleEliminarDesdeModal() {
    if (!validarClave(inputClave.value)) {
      alert('Clave incorrecta.');
      return;
    }
    const existingId = inputId.value.trim();
    if (!existingId) return;
    const confirmar = confirm('¿Eliminar este blog?');
    if (!confirmar) return;
    blogs = blogs.filter((b) => b.id !== existingId);
    guardarBlogs();
    renderBlogs();
    cerrarModal();
  }

  // Eventos
  btnCrear?.addEventListener('click', handleCrearClick);
  btnCerrar?.addEventListener('click', cerrarModal);
  btnCancelar?.addEventListener('click', cerrarModal);
  btnGuardar?.addEventListener('click', handleGuardar);
  btnEliminar?.addEventListener('click', handleEliminarDesdeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) cerrarModal();
  });
  modalBox?.addEventListener('click', (e) => e.stopPropagation());
  viewClose?.addEventListener('click', () => viewModal?.classList.remove('active'));
  viewModal?.addEventListener('click', (e) => {
    if (e.target === viewModal) viewModal.classList.remove('active');
  });
  viewBox?.addEventListener('click', (e) => e.stopPropagation());

  cargarBlogs();
  renderBlogs();
})();
