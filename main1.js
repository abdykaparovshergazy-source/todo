function addTodo() {
    let textIn = inputText.value
    let dateIn = inputDate.value
    if (textIn != '') {
        todosArray.unshift({
            text: textIn,
            date: dateIn,
            checked: false,

        })

        localStorage.setItem('todos', JSON.stringify(todosArray))

        renderTodo()

        inputText.value = ''
        inputDate.value = ''

    }
}

function doneTodo(event) {
    let isDone = event.target.parentNode.classList.contains('done')
    console.log(isDone);
    isDone
        ? event.target.parentNode.classList.remove('done')
        : event.target.parentNode.classList.add('done')

    let index = event.target.parentNode.id
    let newTodo = [...todosArray]   // spreat оператор
    let element = newTodo[index].checked    // false
    newTodo[index].checked = !element

    localStorage.setItem('todos', JSON.stringify(newTodo))

    if (isDone) {
        event.target.parentNode.classList.remove('done')
    }
    else {
        event.target.parentNode.classList.add('done')

    }
}

function delTodo(event) {
    // event.target.parentNode.remove()
    let index = event.target.parentNode.id
    todosArray.splice(index, 1)
    localStorage.setItem('todos', JSON.stringify(todosArray))
    renderTodo()
}