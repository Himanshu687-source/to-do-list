const form = document.getElementById('form');
const alltask = document.getElementById('allTask'); // same as HTML
const input = document.querySelector('input');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if (text == "") return;

    const parent = document.createElement('div');
       parent.style.marginTop= "20px";
    const task = document.createElement('span');
    task.textContent = text;
    task.style.marginRight = "20px";

    const deletebutton = document.createElement('button');
    deletebutton.textContent = "delete";
    deletebutton.style.width = "60px";

    const donebutton = document.createElement('button');
    donebutton.textContent = "done";
    donebutton.style.width = "60px";
    donebutton.style.marginRight = "10px";

    
    donebutton.addEventListener('click', () => {
        task.style.textDecoration = "line-through";
        task.style.color = "gray";
    });

    
    deletebutton.addEventListener('click', () => {
        parent.remove();
    });
          form.reset();
    parent.append(task, donebutton, deletebutton);
    alltask.append(parent);

    input.value = "";
});