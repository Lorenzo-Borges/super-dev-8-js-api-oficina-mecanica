
const BASE_URL = 'https://api.franciscosensaulas.com/api/v1/mecanica';
 
// Mostra uma mensagem de sucesso ou erro no formulário
function mostrarMsg(id, texto, tipo = 'sucesso') {
  const el = document.getElementById(id);
  el.textContent = texto;
  el.className = `msg ${tipo}`;
  el.style.display = 'block';
  setTimeout(() => (el.style.display = 'none'), 3000);
}
 
async function requisicao(metodo, rota, corpo = null) {
  const opcoes = {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
  };
 
  if (corpo) {
    opcoes.body = JSON.stringify(corpo);
  }
 
  const resposta = await fetch(`${BASE_URL}${rota}`, opcoes);
 
  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status}: ${resposta.statusText}`);
  }

  const texto = await resposta.text();
  return texto ? JSON.parse(texto) : null;
}
 
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-section').forEach((s) => s.classList.remove('active'));
 
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
 
    if (btn.dataset.tab === 'pecas') carregarPecas();
    if (btn.dataset.tab === 'estoque') {
      carregarPecasNoSelect();
      carregarEstoques();
    }
  });
});
 
async function carregarPecas() {
  try {
    const pecas = await requisicao('GET', '/pecas');
    renderizarTabelaPecas(pecas);
  } catch (err) {
    mostrarMsg('msg-pecas', 'Erro ao carregar peças: ' + err.message, 'erro');
  }
}
 

async function criarPeca(nome, codigo) {
  return await requisicao('POST', '/pecas', { nome, codigo });
}
 

async function atualizarPeca(id, nome, codigo) {
  return await requisicao('PUT', `/pecas/${id}`, { nome, codigo });
}
 
async function deletarPeca(id) {
  return await requisicao('DELETE', `/pecas/${id}`);
}
 
let pecaEditandoId = null;
 
document.getElementById('btn-salvar-peca').addEventListener('click', async () => {
  const nome   = document.getElementById('peca-nome').value.trim();
  const codigo = document.getElementById('peca-codigo').value.trim();
 
  if (!nome || !codigo) {
    mostrarMsg('msg-pecas', 'Preencha o nome e o código.', 'erro');
    return;
  }
 
  try {
    if (pecaEditandoId) {

      await atualizarPeca(pecaEditandoId, nome, codigo);
      mostrarMsg('msg-pecas', 'Peça atualizada com sucesso!');
      cancelarEdicaoPeca();
    } else {

      await criarPeca(nome, codigo);
      mostrarMsg('msg-pecas', 'Peça cadastrada com sucesso!');
    }
 
    limparFormPeca();
    carregarPecas();
  } catch (err) {
    mostrarMsg('msg-pecas', 'Erro ao salvar peça: ' + err.message, 'erro');
  }
});
 
document.getElementById('btn-cancelar-peca').addEventListener('click', () => {
  cancelarEdicaoPeca();
  limparFormPeca();
});
 
function cancelarEdicaoPeca() {
  pecaEditandoId = null;
  document.getElementById('form-pecas-titulo').textContent = 'Nova peça';
  document.getElementById('btn-cancelar-peca').classList.add('hidden');
}
 
function limparFormPeca() {
  document.getElementById('peca-nome').value   = '';
  document.getElementById('peca-codigo').value = '';
}

function renderizarTabelaPecas(pecas) {
  const tbody = document.getElementById('tbody-pecas');
 
  if (!pecas || pecas.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="vazio">Nenhuma peça encontrada.</td></tr>';
    return;
  }
 
  tbody.innerHTML = pecas.map((p) => `
    <tr>
      <td>${p.id}</td>
      <td>${p.nome}</td>
      <td>${p.codigo}</td>
      <td>
        <button class="btn-editar" onclick="prepararEdicaoPeca(${p.id}, '${p.nome}', '${p.codigo}')">Editar</button>
        <button class="btn-remover" onclick="confirmarDeletePeca(${p.id})">Remover</button>
      </td>
    </tr>
  `).join('');
}
 
async function prepararEdicaoPeca(id, nome, codigo) {
 
  pecaEditandoId = id;
  document.getElementById('peca-nome').value   = nome;
  document.getElementById('peca-codigo').value = codigo;
  document.getElementById('form-pecas-titulo').textContent = `Editando peça #${id}`;
  document.getElementById('btn-cancelar-peca').classList.remove('hidden');
}
 
async function confirmarDeletePeca(id) {
  if (!confirm(`Remover a peça #${id}?`)) return;
 
  try {
    await deletarPeca(id);
    mostrarMsg('msg-pecas', 'Peça removida com sucesso!');
    carregarPecas();
  } catch (err) {
    mostrarMsg('msg-pecas', 'Erro ao remover peça: ' + err.message, 'erro');
  }
}
 
async function carregarEstoques() {
  try {
    const estoques = await requisicao('GET', '/estoques');
    renderizarTabelaEstoque(estoques);
  } catch (err) {
    mostrarMsg('msg-estoque', 'Erro ao carregar estoques: ' + err.message, 'erro');
  }
}
 
async function carregarPecasNoSelect() {
  try {
    const pecas = await requisicao('GET', '/pecas');
    const select = document.getElementById('estoque-peca');
    select.innerHTML = '<option value="">— selecione —</option>';
 
    pecas.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.nome} (${p.codigo})`;
      select.appendChild(opt);
    });
  } catch (err) {
    mostrarMsg('msg-estoque', 'Erro ao carregar peças: ' + err.message, 'erro');
  }
}

async function criarEstoque(quantidade, preco, pecaId) {
  const corpo = { quantidade, preco };
  if (pecaId) corpo.pecaId = pecaId;
  return await requisicao('POST', '/estoques', corpo);
}
 
async function atualizarEstoque(id, quantidade, preco, pecaId) {
  const corpo = { quantidade, preco };
  if (pecaId) corpo.pecaId = pecaId;
  return await requisicao('PUT', `/estoques/${id}`, corpo);
}
 
async function deletarEstoque(id) {
  return await requisicao('DELETE', `/estoques/${id}`);
}

let estoqueEditandoId = null;
 
document.getElementById('btn-salvar-estoque').addEventListener('click', async () => {
  const pecaId    = parseInt(document.getElementById('estoque-peca').value) || null;
  const quantidade = parseInt(document.getElementById('estoque-qtd').value);
  const preco      = parseFloat(document.getElementById('estoque-preco').value);
 
  if (!quantidade || isNaN(quantidade) || !preco || isNaN(preco)) {
    mostrarMsg('msg-estoque', 'Preencha quantidade e preço.', 'erro');
    return;
  }
 
  try {
    if (estoqueEditandoId) {

      await atualizarEstoque(estoqueEditandoId, quantidade, preco, pecaId);
      mostrarMsg('msg-estoque', 'Estoque atualizado com sucesso!');
      cancelarEdicaoEstoque();
    } else {
      await criarEstoque(quantidade, preco, pecaId);
      mostrarMsg('msg-estoque', 'Estoque cadastrado com sucesso!');
    }
 
    limparFormEstoque();
    carregarEstoques();
  } catch (err) {
    mostrarMsg('msg-estoque', 'Erro ao salvar estoque: ' + err.message, 'erro');
  }
});
 
document.getElementById('btn-cancelar-estoque').addEventListener('click', () => {
  cancelarEdicaoEstoque();
  limparFormEstoque();
});
 
function cancelarEdicaoEstoque() {
  estoqueEditandoId = null;
  document.getElementById('form-estoque-titulo').textContent = 'Novo registro de estoque';
  document.getElementById('btn-cancelar-estoque').classList.add('hidden');
}
 
function limparFormEstoque() {
  document.getElementById('estoque-peca').value  = '';
  document.getElementById('estoque-qtd').value   = '';
  document.getElementById('estoque-preco').value = '';
}
 
function renderizarTabelaEstoque(estoques) {
  const tbody = document.getElementById('tbody-estoque');
 
  if (!estoques || estoques.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="vazio">Nenhum registro encontrado.</td></tr>';
    return;
  }
 
  tbody.innerHTML = estoques.map((e) => {
    const nomePeca   = e.peca ? e.peca.nome   : '—';
    const codigoPeca = e.peca ? e.peca.codigo : '—';
 
    return `
      <tr>
        <td>${e.id}</td>
        <td>${nomePeca}</td>
        <td>${codigoPeca}</td>
        <td>${e.quantidade}</td>
        <td>R$ ${parseFloat(e.preco).toFixed(2)}</td>
        <td>
          <button class="btn-editar" onclick="prepararEdicaoEstoque(${e.id}, ${e.pecaId || 'null'}, ${e.quantidade}, ${e.preco})">Editar</button>
          <button class="btn-remover" onclick="confirmarDeleteEstoque(${e.id})">Remover</button>
        </td>
      </tr>
    `;
  }).join('');
}
 
async function prepararEdicaoEstoque(id, pecaId, quantidade, preco) {
  estoqueEditandoId = id;
 
  await carregarPecasNoSelect();
 
  document.getElementById('estoque-peca').value  = pecaId || '';
  document.getElementById('estoque-qtd').value   = quantidade;
  document.getElementById('estoque-preco').value = preco;
  document.getElementById('form-estoque-titulo').textContent = `Editando estoque #${id}`;
  document.getElementById('btn-cancelar-estoque').classList.remove('hidden');
}
 
async function confirmarDeleteEstoque(id) {
  if (!confirm(`Remover o estoque #${id}?`)) return;
 
  try {
    await deletarEstoque(id);
    mostrarMsg('msg-estoque', 'Registro removido com sucesso!');
    carregarEstoques();
  } catch (err) {
    mostrarMsg('msg-estoque', 'Erro ao remover estoque: ' + err.message, 'erro');
  }
}
 
carregarPecas();