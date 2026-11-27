const token = localStorage.getItem('vetcare_token');
if (!token) window.location.href = 'index.html';

document.getElementById('userName').innerText = `Olá, ${localStorage.getItem('vetcare_user') || 'Admin'}`;

const headersAuth = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
};

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

function mostrarAba(aba, btn) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`aba-${aba}`).classList.remove('hidden');
    btn.classList.add('active');
}

async function carregarTudo() {
    const [resTutores, resPets, resAg] = await Promise.all([
        fetch('/api/tutores', { headers: headersAuth }),
        fetch('/api/pets', { headers: headersAuth }),
        fetch('/api/agendamentos', { headers: headersAuth })
    ]);

    if (resTutores.status === 401 || resTutores.status === 403) return logout();

    const tutores = await resTutores.json();
    const pets = await resPets.json();
    const agendamentos = await resAg.json();

    document.getElementById('listaTutores').innerHTML = tutores.map(t =>
        `<tr><td>${t.id}</td><td>${t.nome}</td><td>${t.cpf}</td><td>${t.telefone}</td></tr>`
    ).join('');

    document.getElementById('listaPets').innerHTML = pets.map(p =>
        `<tr><td>${p.id}</td><td>${p.nome}</td><td>${p.especie}</td><td>${p.raca}</td><td>${p.tutor_id}</td></tr>`
    ).join('');

    document.getElementById('listaAgendamentos').innerHTML = agendamentos.map(a =>
        `<tr><td>${a.id}</td><td>${new Date(a.data_hora).toLocaleString('pt-BR')}</td><td>${a.motivo}</td><td>${a.pet_id}</td></tr>`
    ).join('');
}

document.getElementById('formTutor').addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('/api/tutores', {
        method: 'POST',
        headers: headersAuth,
        body: JSON.stringify({
            nome: document.getElementById('tutorNome').value,
            cpf: document.getElementById('tutorCpf').value,
            telefone: document.getElementById('tutorTel').value
        })
    });
    e.target.reset();
    carregarTudo();
});

document.getElementById('formPet').addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('/api/pets', {
        method: 'POST',
        headers: headersAuth,
        body: JSON.stringify({
            nome: document.getElementById('petNome').value,
            especie: document.getElementById('petEspecie').value,
            raca: document.getElementById('petRaca').value,
            tutor_id: document.getElementById('petTutorId').value
        })
    });
    e.target.reset();
    carregarTudo();
});

document.getElementById('formAgendamento').addEventListener('submit', async (e) => {
    e.preventDefault();
    await fetch('/api/agendamentos', {
        method: 'POST',
        headers: headersAuth,
        body: JSON.stringify({
            data_hora: document.getElementById('agData').value.replace('T', ' ') + ':00',
            motivo: document.getElementById('agMotivo').value,
            pet_id: document.getElementById('agPetId').value
        })
    });
    e.target.reset();
    carregarTudo();
});

carregarTudo();