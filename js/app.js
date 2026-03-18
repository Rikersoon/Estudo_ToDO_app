const state = {
  tasks: [],
  filter: 'all',
};

const elements = {
  taskInput:      document.getElementById('taskInput'),
  prioritySelect: document.getElementById('prioritySelect'),
  addBtn:         document.getElementById('addBtn'),
  taskList:       document.getElementById('taskList'),
  emptyState:     document.getElementById('emptyState'),
  clearDone:      document.getElementById('clearDone'),
  countAll:       document.getElementById('count-all'),
  countPending:   document.getElementById('count-pending'),
  countDone:      document.getElementById('count-done'),
  progressCircle: document.getElementById('progressCircle'),
  progressLabel:  document.getElementById('progressLabel'),
  dateDisplay:    document.getElementById('dateDisplay'),
  filterBtns:     document.querySelectorAll('.filter-btn'),
};



//Salva o array de tarefas no localStorage como JSON.
function saveTasks() {
  localStorage.setItem('taskflow_tasks', JSON.stringify(state.tasks));
}

 //Carrega as tarefas salvas.
 //Se não existir nada, retorna um array vazio.
function loadTasks() {
  const saved = localStorage.getItem('taskflow_tasks');
  return saved ? JSON.parse(saved) : [];
}

//Gera um ID único simples baseado no timestamp.
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}

function createTask(text, priority) {
  return {
    id:        generateId(),
    text:      text.trim(),
    priority:  priority,
    done:      false,
    createdAt: new Date().toISOString(),
  };
}

// Lê o input, valida, cria a tarefa e atualiza a UI.
function addTask() {
  const text = elements.taskInput.value.trim();

  // Validação para não adicionar tarefa vazia
  if (!text) {
    elements.taskInput.focus();
    return;
  }

  const priority = elements.prioritySelect.value;
  const task = createTask(text, priority);

  state.tasks.unshift(task); // Adiciona no início da lista
  saveTasks();

  elements.taskInput.value = '';
  elements.taskInput.focus();

  renderAll();
}

// Alterna o status de concluída/pendente de uma tarefa.
// @param {string} id - ID da tarefa
function toggleTask(id) {
  const task = state.tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
    renderAll();
  }
}

// Remove uma tarefa pelo ID.
// @param {string} id - ID da tarefa
function deleteTask(id) {
  // filter retorna um novo array sem o item removido
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveTasks();
  renderAll();
}

// Remove todas as tarefas marcadas como concluídas.
function clearDoneTasks() {
  state.tasks = state.tasks.filter(t => !t.done);
  saveTasks();
  renderAll();
}


//filtros

function getFilteredTasks() {
  const { tasks, filter } = state;

  switch (filter) {
    case 'pending': return tasks.filter(t => !t.done);
    case 'done':    return tasks.filter(t => t.done);
    case 'high':    return tasks.filter(t => t.priority === 'high');
    case 'medium':  return tasks.filter(t => t.priority === 'medium');
    case 'low':     return tasks.filter(t => t.priority === 'low');
    default:        return tasks; // 'all'
  }
}

function renderTaskItem(task) {
  return `
    <li class="task-item ${task.done ? 'done' : ''}" data-id="${task.id}">
      <input
        type="checkbox"
        class="task-checkbox"
        ${task.done ? 'checked': ''}
        aria-label="Marcar como concluída"
      />
      <span class="task-priority-bar ${task.priority}"></span>
      <span class="task-text">${escapeHTML(task.text)}</span>
      <button class="task-delete" aria-label="Remover tarefa">✕</button>
    </li>
  `;
}

//Renderiza a lista de tarefas no DOM.
function renderTaskList() {
  const filtered = getFilteredTasks();

  if (filtered.length === 0) {
    elements.taskList.innerHTML = '';
    elements.emptyState.classList.add('visible');
  } else {
    elements.emptyState.classList.remove('visible');
    elements.taskList.innerHTML = filtered.map(renderTaskItem).join('');
  }
}

// Atualiza os contadores na sidebar.
function renderCounts() {
  elements.countAll.textContent = state.tasks.length;
  elements.countPending.textContent = state.tasks.filter(t => !t.done).length;
  elements.countDone.textContent = state.tasks.filter(t => t.done).length;
}

function renderProgress() {
  const total = state.tasks.length;
  const done  = state.tasks.filter(t => t.done).length;
  const pct   = total === 0 ? 0 : Math.round((done / total) * 100);

  const circumference = 138.2;
  const offset = circumference - (pct / 100) * circumference;

  elements.progressCircle.style.strokeDashoffset = offset;
  elements.progressLabel.textContent = `${pct}%`;
}

// Função principal — chama todas as sub-renders.
function renderAll() {
  renderTaskList();
  renderCounts();
  renderProgress();
}



// Escapa caracteres HTML para evitar XSS.
// Sempre sanitize dados inseridos pelo usuário!
// @param {string} str
// @returns {string}
function escapeHTML(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return str.replace(/[&<>"']/g, ch => map[ch]);
}

// Renderiza a data atual no formato "Segunda-feira, 1 de Janeiro".
function renderDate() {
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  elements.dateDisplay.textContent = new Date().toLocaleDateString('pt-BR', options);
}


// Botão "Adicionar"
elements.addBtn.addEventListener('click', addTask);

// Tecla Enter no input
elements.taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// Delegação de eventos na lista:
// Em vez de um listener por item, usamos um único
// listener no elemento pai (taskList).
elements.taskList.addEventListener('click', (e) => {
  const item = e.target.closest('.task-item');
  if (!item) return;

  const id = item.dataset.id;

  if (e.target.classList.contains('task-checkbox')) toggleTask(id);
  if (e.target.classList.contains('task-delete'))   deleteTask(id);
});

// Filtros da sidebar
elements.filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    elements.filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.filter = btn.dataset.filter;
    renderAll();
  });
});

// Limpar concluídas
elements.clearDone.addEventListener('click', clearDoneTasks);


function init() {
  state.tasks = loadTasks();
  renderDate();
  renderAll();
}

init();
