import spacy

SKILL_LIST = [
    'python', 'data analysis', 'machine learning', 'deep learning', 'nlp',
    'natural language processing', 'data science', 'product management',
    'software development', 'algorithms', 'statistics', 'modeling',
    'cloud computing', 'computer vision', 'sql', 'communications',
    'project management', 'leadership', 'teamwork', 'research'
]

try:
    nlp = spacy.load('en_core_web_sm')
except OSError:
    from spacy.cli import download
    download('en_core_web_sm')
    nlp = spacy.load('en_core_web_sm')
