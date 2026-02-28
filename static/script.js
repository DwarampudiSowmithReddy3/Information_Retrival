// DOM Elements
const documentText = document.getElementById('documentText');
const wordsPerPassage = document.getElementById('wordsPerPassage');
const fileUpload = document.getElementById('fileUpload');
const uploadBtn = document.getElementById('uploadBtn');
const uploadStatus = document.getElementById('uploadStatus');
const searchSection = document.getElementById('searchSection');
const searchQuery = document.getElementById('searchQuery');
const searchBtn = document.getElementById('searchBtn');
const searchStatus = document.getElementById('searchStatus');
const resultsSection = document.getElementById('resultsSection');
const resultsContainer = document.getElementById('resultsContainer');
const resultsSummary = document.getElementById('resultsSummary');

// File upload handler
fileUpload.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (file) {
        try {
            const text = await file.text();
            documentText.value = text;
            showStatus(uploadStatus, 'File loaded successfully!', 'success');
        } catch (error) {
            showStatus(uploadStatus, 'Error reading file: ' + error.message, 'error');
        }
    }
});

// Upload document handler
uploadBtn.addEventListener('click', async () => {
    const text = documentText.value.trim();
    const words = parseInt(wordsPerPassage.value) || 50;
    
    if (!text) {
        showStatus(uploadStatus, 'Please enter document text', 'error');
        return;
    }
    
    uploadBtn.disabled = true;
    uploadBtn.innerHTML = '<span class="btn-icon">⏳</span> Processing...';
    
    try {
        const response = await fetch('/upload', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                words_per_passage: words
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            showStatus(uploadStatus, 
                `✓ Document processed successfully! Created ${data.passage_count} passage(s) with ${data.words_per_passage} words each.`, 
                'success'
            );
            searchSection.style.display = 'block';
            resultsSection.style.display = 'none';
            resultsContainer.innerHTML = '';
            searchQuery.value = '';
            searchQuery.focus();
        } else {
            showStatus(uploadStatus, data.error || 'Error processing document', 'error');
        }
    } catch (error) {
        showStatus(uploadStatus, 'Error: ' + error.message, 'error');
    } finally {
        uploadBtn.disabled = false;
        uploadBtn.innerHTML = '<span class="btn-icon">📤</span> Process Document';
    }
});

// Search handler
searchBtn.addEventListener('click', performSearch);
searchQuery.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

async function performSearch() {
    const query = searchQuery.value.trim();
    
    if (!query) {
        showStatus(searchStatus, 'Please enter a search query', 'error');
        return;
    }
    
    searchBtn.disabled = true;
    searchBtn.innerHTML = '<span class="btn-icon">⏳</span> Searching...';
    resultsContainer.innerHTML = '<div class="empty-state"><div class="empty-state-icon">⏳</div><div class="empty-state-text">Searching...</div></div>';
    resultsSection.style.display = 'block';
    
    try {
        const response = await fetch('/search', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query: query
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            displayResults(data);
            showStatus(searchStatus, 
                `Found ${data.result_count} matching passage(s) for "${data.query}"`, 
                data.result_count > 0 ? 'success' : 'info'
            );
        } else {
            showStatus(searchStatus, data.error || 'Error performing search', 'error');
            resultsContainer.innerHTML = '<div class="empty-state"><div class="empty-state-icon">❌</div><div class="empty-state-text">' + (data.error || 'Error performing search') + '</div></div>';
        }
    } catch (error) {
        showStatus(searchStatus, 'Error: ' + error.message, 'error');
        resultsContainer.innerHTML = '<div class="empty-state"><div class="empty-state-icon">❌</div><div class="empty-state-text">Error: ' + error.message + '</div></div>';
    } finally {
        searchBtn.disabled = false;
        searchBtn.innerHTML = '<span class="btn-icon">🔎</span> Search';
    }
}

function displayResults(data) {
    if (data.result_count === 0) {
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <div class="empty-state-text">No passages found containing "${data.query}"</div>
            </div>
        `;
        resultsSummary.textContent = `0 results for "${data.query}"`;
        return;
    }
    
    resultsSummary.textContent = `${data.result_count} result${data.result_count !== 1 ? 's' : ''} for "${data.query}"`;
    
    const queryTerms = data.query.toLowerCase().split(/\s+/);
    resultsContainer.innerHTML = data.results.map(result => {
        const highlightedText = highlightTerms(result.text, queryTerms);
        return `
            <div class="result-card">
                <div class="result-header">
                    <div class="result-number">
                        📄 Passage #${result.passage_number}
                    </div>
                    <div class="occurrence-badge">
                        <span>🔢</span>
                        ${result.occurrences} occurrence${result.occurrences !== 1 ? 's' : ''}
                    </div>
                </div>
                <div class="result-text">${highlightedText}</div>
            </div>
        `;
    }).join('');
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function highlightTerms(text, terms) {
    let highlighted = text;
    terms.forEach(term => {
        const regex = new RegExp(`\\b(${escapeRegex(term)})\\b`, 'gi');
        highlighted = highlighted.replace(regex, '<span class="highlight">$1</span>');
    });
    return highlighted;
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function showStatus(element, message, type) {
    element.textContent = message;
    element.className = `status-message ${type}`;
    setTimeout(() => {
        element.className = 'status-message';
    }, 5000);
}

