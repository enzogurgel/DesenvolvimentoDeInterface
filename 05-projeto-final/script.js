function normalizar(texto) {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }
  
  const busca = document.querySelector('#busca');
  const categoria = document.querySelector('#categoria');
  const cards = document.querySelectorAll('#lista .project');
  const statusMsg = document.querySelector('#status');
  
  function atualizarProjetos() {
    const termo = normalizar(busca.value);
    let quantidade = 0;
  
    for (const card of cards) {
      const texto = [...card.children].map((el) => el.textContent).join(' ');
      const corresponde = normalizar(texto).includes(termo);
      const categoriaCorreta =
        !categoria.value || card.dataset.categoria === categoria.value;
  
      card.hidden = !(corresponde && categoriaCorreta);
  
      if (!card.hidden) quantidade++;
    }
  
    statusMsg.textContent = quantidade
      ? quantidade +
        (quantidade === 1 ? ' projeto encontrado' : ' projetos encontrados')
      : 'Nenhum projeto encontrado.';
  }
  
  busca.addEventListener('input', atualizarProjetos);
  categoria.addEventListener('change', atualizarProjetos);
  
  document.querySelector('#limpar').addEventListener('click', () => {
    busca.value = '';
    categoria.value = '';
    atualizarProjetos();
  });
  
  atualizarProjetos();