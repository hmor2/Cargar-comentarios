const btnLoad = document.getElementById("btnLoad");
const select = document.getElementById("select");
const posts = document.getElementById("posts");

function cargarComentarios(postId) {
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
        .then(response => response.json())
        .then(comments => {
            let commentsDiv = document.getElementById(`comments-${postId}`);
            let textoComentarios = "";

            comments.forEach(comment => {
                textoComentarios += `
                <div class="border rounded p-2 mb-2">
                    <strong>${comment.name}</strong>
                    <p class="mb-0">${comment.body}</p>
                </div>`;
            });

            commentsDiv.innerHTML = textoComentarios;
        });
}

window.cargarComentarios = cargarComentarios;

btnLoad.addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(json => {
            select.innerHTML = "<option value=''>Seleccione un usuario</option>";

            json.forEach(user => {
                let option = document.createElement("option");
                option.value = user.id;
                option.text = user.name;
                select.appendChild(option);
            });
        });
});

select.addEventListener("change", () => {
    let userId = select.value;

    if (!userId) {
        posts.innerHTML = "";
        return;
    }

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
        .then(response => response.json())
        .then(json => {
            let texto = "";

            json.forEach(post => {
                texto += `
                <div class="card mb-3">
                    <div class="card-body">
                        <h5 class="card-title">${post.title}</h5>
                        <p class="card-text">${post.body}</p>
                        <button class="btn btn-secondary btn-sm" onclick="cargarComentarios(${post.id})">
                            Cargar comentarios
                        </button>

                        <div id="comments-${post.id}" class="mt-3"></div>
                    </div>
                </div>`;
            });

            posts.innerHTML = texto;
        });
});