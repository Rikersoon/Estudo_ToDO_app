
# TaskFlow — Gerenciador de Tarefas

<img width="1855" height="913" alt="Captura de tela 2026-03-18 123324" src="https://github.com/user-attachments/assets/87c10f18-a1e6-4338-b02d-5349b848048a" />

---
Gerenciador de tarefas moderno e projeto de estudo feito com **HTML, CSS e JavaScript (Vanilla JS)** — sem frameworks, sem dependências.

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JS](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## Funcionalidades

- Adicionar tarefas com prioridade (Alta, Média, Baixa)
- Marcar tarefas como concluídas
- Remover tarefas individualmente
- Filtrar por status (Todas, Pendentes, Concluídas)
- Filtrar por prioridade
- Anel de progresso com % de conclusão
- Contadores em tempo real na sidebar
- Dados persistidos com **localStorage**
- Design responsivo (mobile-friendly)

---

## Estrutura de arquivos

```
todo-app/
├── index.html
├── css/
│   └── style.css    # Estilos, variáveis CSS
├── js/
│   └── app.js       # Toda a lógica da aplicação
└── README.md
```

---

## Conceitos de JavaScript utilizados

| Conceito | Onde é usado |
|---|---|
| Manipulação do DOM | `renderTaskList()`, `renderCounts()` |
| Event Listeners | `click`, `keydown` |
| Delegação de eventos | Listener único no `<ul>` para todos os itens |
| `localStorage` | `saveTasks()` e `loadTasks()` |
| Array methods | `filter`, `map`, `find`, `unshift` |
| Template strings | `renderTaskItem()` |
| Funções | `createTask()`, `escapeHTML()` |
| Prevenção de XSS | `escapeHTML()` sanitiza o input do usuário |
