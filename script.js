function adicionarTarefa(){
    const input = document.getElementById('input');
    const but = document.getElementById('but');
    const lista = document.getElementById('lista');
    
    but.addEventListener('click', () => {
        const tarefa = input.value.trim();

        if (tarefa != '') {
            const item = document.createElement('li');
            item.innerHTML = `${tarefa} <button class='butConclui' type="button">Concluir</button>`;
            lista.appendChild(item);
            input.value = '';

            const but_Conclui = item.querySelector('.butConclui');

            but_Conclui.addEventListener('click', () => {
                item.remove();
            });

        }

    })
}