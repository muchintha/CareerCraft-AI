import json
import os
from typing import List
import requests
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores.faiss import FAISS
from langchain_core.documents import Document
from config import DATA_DIR, OLLAMA_API_URL, OLLAMA_MODEL


def load_career_documents() -> List[Document]:
    documents = []
    if not os.path.exists(DATA_DIR):
        return documents

    for filename in os.listdir(DATA_DIR):
        if filename.lower().endswith('.txt'):
            path = os.path.join(DATA_DIR, filename)
            with open(path, 'r', encoding='utf-8') as f:
                text = f.read().strip()
            if text:
                documents.append(Document(page_content=text, metadata={'source': filename}))

    return documents


def create_vector_store(documents: List[Document]) -> FAISS:
    embeddings = HuggingFaceEmbeddings(model_name='sentence-transformers/all-MiniLM-L6-v2')
    return FAISS.from_documents(documents, embeddings)


def retrieve_answer(question: str) -> str:
    documents = load_career_documents()
    if not documents:
        return None

    vector_store = create_vector_store(documents)
    relevant_docs = vector_store.similarity_search(question, k=3)
    context = '\n\n'.join([doc.page_content for doc in relevant_docs])

    if not context:
        return None

    prompt = (
        'Use the following career guidance documents to answer the question clearly and concisely. ' 
        f'Context:\n{context}\n\nQuestion: {question}\nAnswer:'
    )

    headers = {'Content-Type': 'application/json'}
    body = {
        'model': OLLAMA_MODEL,
        'messages': [
            {'role': 'system', 'content': 'You are a career and resume assistant.'},
            {'role': 'user', 'content': prompt}
        ]
    }

    response = requests.post(OLLAMA_API_URL, headers=headers, data=json.dumps(body), timeout=30)
    response.raise_for_status()
    data = response.json()
    choices = data.get('choices') or []
    if not choices:
        return None

    return choices[0].get('message', {}).get('content', '').strip()
