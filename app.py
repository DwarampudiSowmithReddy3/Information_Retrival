"""
Flask Web Application for Passage-Based Retrieval System
"""

from flask import Flask, render_template, request, jsonify
import re
from typing import List, Tuple

app = Flask(__name__)

# Store the current document and passages in session (in-memory for simplicity)
current_passages = []
current_words_per_passage = 50


def split_into_passages(text: str, words_per_passage: int = 50) -> List[str]:
    """Split a document into passages of fixed word length."""
    words = text.split()
    passages = []
    for i in range(0, len(words), words_per_passage):
        passage = " ".join(words[i:i + words_per_passage])
        passages.append(passage)
    return passages


def count_occurrences(text: str, query_terms: List[str]) -> int:
    """Count the total occurrences of query terms in a text (case-insensitive)."""
    text_lower = text.lower()
    total_count = 0
    for term in query_terms:
        pattern = r'\b' + re.escape(term.lower()) + r'\b'
        matches = re.findall(pattern, text_lower)
        total_count += len(matches)
    return total_count


def search_passages(passages: List[str], query_terms: List[str]) -> List[Tuple[int, str, int]]:
    """Search for query terms in passages and return matching passages."""
    results = []
    for idx, passage in enumerate(passages, start=1):
        passage_lower = passage.lower()
        contains_term = any(
            re.search(r'\b' + re.escape(term.lower()) + r'\b', passage_lower)
            for term in query_terms
        )
        if contains_term:
            count = count_occurrences(passage, query_terms)
            results.append((idx, passage, count))
    return results


@app.route('/')
def index():
    """Render the main page."""
    return render_template('index.html')


@app.route('/upload', methods=['POST'])
def upload_document():
    """Handle document upload and process it into passages."""
    global current_passages, current_words_per_passage
    
    data = request.json
    document_text = data.get('text', '').strip()
    words_per_passage = int(data.get('words_per_passage', 50))
    
    if not document_text:
        return jsonify({'error': 'No document text provided'}), 400
    
    if words_per_passage <= 0:
        words_per_passage = 50
    
    current_words_per_passage = words_per_passage
    current_passages = split_into_passages(document_text, words_per_passage)
    
    return jsonify({
        'success': True,
        'passage_count': len(current_passages),
        'words_per_passage': words_per_passage
    })


@app.route('/search', methods=['POST'])
def search():
    """Handle search queries."""
    global current_passages
    
    if not current_passages:
        return jsonify({'error': 'No document loaded. Please upload a document first.'}), 400
    
    data = request.json
    query = data.get('query', '').strip()
    
    if not query:
        return jsonify({'error': 'No query provided'}), 400
    
    query_terms = query.split()
    results = search_passages(current_passages, query_terms)
    
    # Format results for JSON response
    formatted_results = [
        {
            'passage_number': num,
            'text': text,
            'occurrences': count
        }
        for num, text, count in results
    ]
    
    return jsonify({
        'success': True,
        'query': query,
        'results': formatted_results,
        'result_count': len(formatted_results)
    })


if __name__ == '__main__':
    app.run(debug=True, port=5000)

