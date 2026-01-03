const statusMessage = document.getElementById('statusMessage');
const btn= document.querySelector('button');    
const taskList= document.getElementById('taskList');

btn.addEventListener('click', async function(e) {
    e.preventDefault();

    const taskText= document.getElementById('taskText');
    const date= document.getElementById('date');
    const priority= document.getElementById('priority');

    statusMessage.textContent = '';
    statusMessage.className = '';

    if (!taskText.value.trim() || !date.value || !priority.value) {
        statusMessage.textContent = 'Bitte füllen Sie alle Felder aus.';
        statusMessage.classList.add('error');
        return;
    } 
    const task= document.createElement('li');
    task.innerHTML= `${taskText.value} -- ${date.value} -- Priorität: ${priority.value} <br>`;
    taskList.appendChild(task);

    btn.disabled = true;
    statusMessage.textContent = 'Aufgabe wird gespeichert...';
    statusMessage.classList.add('loading');

    try {
        const response= await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: taskText.value,
                dueDate: date.value,
                priority: priority.value
            })
        });

         if (!response.ok) {
            throw new Error('Serverfehler');
        }

        const data= await response.json();
        console.log('Server response:', data);

        statusMessage.textContent = '✅ Aufgabe erfolgreich gespeichert!';
        statusMessage.className = 'success';

        taskText.value= '';
        date.value='';
        priority.value= 'heigh';

    } catch(error) {
        console.error(error);
        statusMessage.textContent = '❌ Fehler beim Speichern der Aufgabe.';
        statusMessage.className = 'error';
    } finally {
        btn.disabled = false;
    }
        
});