document.getElementById('postForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const postTitle = document.getElementById('postTitle').value;
    const postContent = document.getElementById('postContent').value;
    const postImage = document.getElementById('postImage').files[0];

    const postContainer = document.createElement('div');
    postContainer.classList.add('post');

    const titleElement = document.createElement('h3');
    titleElement.textContent = postTitle;
    postContainer.appendChild(titleElement);

    const contentElement = document.createElement('p');
    contentElement.textContent = postContent;
    postContainer.appendChild(contentElement);

    if (postImage) {
        const imageElement = document.createElement('img');
        imageElement.src = URL.createObjectURL(postImage);
        imageElement.alt = postTitle;
        postContainer.appendChild(imageElement);
    }

    document.getElementById('postsContainer').appendChild(postContainer);

    // Limpar o formulário
    document.getElementById('postForm').reset();
});
