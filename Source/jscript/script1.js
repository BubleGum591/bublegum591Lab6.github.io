document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('masonryForm');
    const messageBox = document.getElementById('message');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Збір даних
            const data = {
                title: document.getElementById('title').value,
                text: document.getElementById('text').value,
                height: document.getElementById('height').value,
                color: document.getElementById('color').value
            };

            // Відправка на сервер (AJAX)
            fetch('Source/phpscript/save_data.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                if(result.status === 'success') {
                    messageBox.innerText = "Дані успішно збережено!";
                    form.reset();
                    setTimeout(() => messageBox.innerText = "", 3000);
                } else {
                    messageBox.style.color = 'red';
                    messageBox.innerText = "Помилка збереження!";
                }
            })
            .catch(error => console.error('Error:', error));
        });
    }
});