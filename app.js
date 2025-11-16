const API_URL = 'https://api-medicos-olkt.onrender.com/medicos';

const tbody = document.getElementById('medicos-body');
const errorBox = document.getElementById('error');

function setLoading(){
  tbody.innerHTML = '<tr class="loading-row"><td colspan="4">Carregando dados...</td></tr>';
}

function showError(msg){
  errorBox.textContent = msg;
  errorBox.classList.remove('hidden');
  tbody.innerHTML = '<tr class="loading-row"><td colspan="4">Não foi possível carregar os dados.</td></tr>';
}

function formatPhone(t){
  if(!t) return '—';
  return t;
}

function createRow(med){
  const tr = document.createElement('tr');

  const nomeTd = document.createElement('td');
  nomeTd.textContent = med.nome || med.name || '—';
  nomeTd.setAttribute('data-label','Nome');

  const telTd = document.createElement('td');
  const phone = med.telefone || med.telefone1 || med.phone || med.telefone || '—';
  telTd.innerHTML = phone !== '—' ? `<a href="tel:${phone}">${formatPhone(phone)}</a>` : '—';
  telTd.setAttribute('data-label','Telefone');

  const emailTd = document.createElement('td');
  const email = med.email || med.e_mail || '—';
  emailTd.innerHTML = email !== '—' ? `<a href="mailto:${email}">${email}</a>` : '—';
  emailTd.setAttribute('data-label','E-Mail');

  const descTd = document.createElement('td');
  descTd.textContent = med.descricao || med.descricao_curta || med.description || '—';
  descTd.setAttribute('data-label','Descrição');

  tr.appendChild(nomeTd);
  tr.appendChild(telTd);
  tr.appendChild(emailTd);
  tr.appendChild(descTd);

  return tr;
}

async function loadMedicos(){
  setLoading();
  errorBox.classList.add('hidden');

  try{
    const resp = await fetch(API_URL, {cache:'no-store'});
    if(!resp.ok) throw new Error(`Resposta da API: ${resp.status}`);

    const data = await resp.json();
    if(!Array.isArray(data)) throw new Error('Formato inesperado (não é array)');

    if(data.length === 0){
      tbody.innerHTML = '<tr class="loading-row"><td colspan="4">Nenhum médico encontrado.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    data.forEach(med => {
      const row = createRow(med);
      tbody.appendChild(row);
    });
  }catch(err){
    console.error(err);
    showError('Erro ao buscar dados: ' + (err.message || err));
  }
}

// Carrega quando a página estiver pronta
window.addEventListener('DOMContentLoaded', ()=>{
  loadMedicos();
});
