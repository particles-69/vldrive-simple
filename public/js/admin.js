function showCreateModal() {
    document.getElementById('createModal').classList.add('active');
}

function hideCreateModal() {
    document.getElementById('createModal').classList.remove('active');
}

function addLinkInput() {
    const container = document.getElementById('linksContainer');
    const div = document.createElement('div');
    div.className = 'link-input';
    div.innerHTML = `
        <input type="text" placeholder="File name" class="link-name" required>
        <input type="url" placeholder="URL (Drive link or any URL)" class="link-url" required>
    `;
    container.appendChild(div);
}

async function createFileLink(event) {
    event.preventDefault();

    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const linkInputs = document.querySelectorAll('.link-input');

    const links = Array.from(linkInputs).map(input => ({
        name: input.querySelector('.link-name').value,
        url: input.querySelector('.link-url').value
    }));

    const response = await fetch('/api/files/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, links })
    });

    const data = await response.json();

    if (data.success) {
        alert('File link created! URL: ' + window.location.origin + data.url);
        window.location.reload();
    }
}

async function deleteLink(id) {
    if (!confirm('Delete this file link?')) return;

    await fetch('/api/files/' + id, { method: 'DELETE' });
    window.location.reload();
}

function copyLink(path) {
    navigator.clipboard.writeText(window.location.origin + path);
    alert('Link copied!');
}
