fetch("https://jsonplaceholder.typicode.com/posts")
.then(response => response.json())
.then(data => {
    const postsContainer = document.getElementById('posts')
    data.forEach(post => {
        const card = document.createElement('div')
        card.classList.add('card')

        card.innerHTML = `
        <div class="title">${post.title}</div>
        <div class="body">${post.body}</div>
        `
        postsContainer.appendChild(card)
    })
})