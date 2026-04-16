function salvar() {
    const texto = document.getElementById("campo-texto").value
    const input = document.getElementById("campo-texto")

    if (texto === "") return

    const li = document.createElement("li")

    const span = document.createElement("span")
    span.textContent = texto

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    
    checkbox.onchange = function(){
        if(this.checked){
            span.classList.add("completed");
        } else {
            span.classList.remove("completed");
        }
    }

    li.appendChild(span)
    li.appendChild(checkbox)

    document.getElementById("lista-tarefas").appendChild(li)

    input.value = ""
}
