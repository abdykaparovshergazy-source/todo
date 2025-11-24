
addBtn.addEventListener('click', addTodo)





let todosArray = localStorage.getItem('todos') === null
    ? []
    : [...JSON.parse(localStorage.getItem('todos'))]


function renderTodo() {
    ul.innerHTML = ''

    if (todosArray.length === 0) {
        let li = document.createElement('li')
        li.textContent = 'no task...'
        ul.append(li)
        return
    }

    todosArray.map((todo, id) => {
        let li = document.createElement('li')
        li.classList = 'taskItem'
        li.id = id


        let doneImg = document.createElement('img')
        doneImg.src = './img/2.jpg'
        doneImg.classList = 'btn'
        doneImg.addEventListener('click', doneTodo)

        let delImg = document.createElement('img')
        delImg.src = './img/3.jpg'
        delImg.classList = 'btn'
        delImg.addEventListener('click', delTodo)

        li.append(todo.text)
        li.append(doneImg)
        li.append(delImg)
        ul.append(li)
    })
}


renderTodo()