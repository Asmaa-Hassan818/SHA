// Category Filtering
document.querySelectorAll('.category').forEach(category => {
    category.addEventListener('click', () => {
        document.querySelector('.category.active')?.classList.remove('active');
        category.classList.add('active');
        
        const selectedCategory = category.dataset.category;
        const questions = document.querySelectorAll('.question');
        
        questions.forEach(question => {
            const tags = question.dataset.tags.split(',');
            if (selectedCategory === 'All' || tags.includes(selectedCategory)) {
                question.style.display = 'block';
            } else {
                question.style.display = 'none';
            }
        });
    });
});

// Like/Dislike Functionality
document.querySelectorAll('.like-btn, .dislike-btn').forEach(button => {
    button.addEventListener('click', () => {
        const countSpan = button.querySelector('span');
        let count = parseInt(button.dataset[button.classList.contains('like-btn') ? 'likes' : 'dislikes']);
        count++;
        button.dataset[button.classList.contains('like-btn') ? 'likes' : 'dislikes'] = count;
        countSpan.textContent = count;
    });
});

// Question Form Submission
document.getElementById('question-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('question-title').value.trim();
    const description = document.getElementById('question-description').value.trim();
    const code = document.getElementById('question-code').value.trim();
    const tags = Array.from(document.getElementById('question-tags').selectedOptions).map(option => option.value);

    // Validation
    if (title.length < 10) {
        alert('Question title must be at least 10 characters long.');
        return;
    }
    if (description.length < 10) {
        alert('Question description must be at least 10 characters long.');
        return;
    }
    if (tags.length === 0) {
        alert('Please select at least one tag.');
        return;
    }

    // Simulate posting (append to questions-container)
    const questionsContainer = document.querySelector('.questions-container');
    const newQuestion = document.createElement('div');
    newQuestion.classList.add('question');
    newQuestion.dataset.tags = tags.join(',');
    
    const codeBlock = code ? `
        <pre><code class="language-${tags.includes('JavaScript') ? 'javascript' : tags.includes('Python') ? 'python' : 'text'}">
${code}
        </code></pre>
    ` : '';

    newQuestion.innerHTML = `
        <div class="question-header">
            <a href="#" class="question-title">${title}</a>
            <div class="question_i">
                <span><i class="fas fa-eye"></i> 0</span>
                <span><i class="fas fa-comment"></i> 0 answers</span>
                <span><i class="fas fa-clock"></i> Just now</span>
            </div>
        </div>
        <p>${description}</p>
        ${codeBlock}
        <div class="question-tags">
            ${tags.map(tag => `<div class="tag">${tag}</div>`).join('')}
        </div>
        <div class="question-footer">
            <div class="question-actions">
                <button class="like-btn" data-likes="0"><i class="fas fa-thumbs-up"></i> <span>0</span></button>
                <button class="dislike-btn" data-dislikes="0"><i class="fas fa-thumbs-down"></i> <span>0</span></button>
                <button class="bookmark-btn"><i class="fas fa-bookmark"></i> Save</button>
                <button class="share-btn"><i class="fas fa-share"></i> Share</button>
            </div>
            <div class="question-user">
                <div class="user-avatar">U</div>
                <div class="user-name">User</div>
            </div>
        </div>
    `;
    questionsContainer.prepend(newQuestion);
    document.getElementById('question-form').reset();
    alert('Question posted successfully!');
});


