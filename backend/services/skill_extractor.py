import re
from collections import defaultdict
from typing import Dict
from utils.spacy_nlp import nlp

SKILL_CATEGORIES = {
    'programming_languages': ['python', 'java', 'c++', 'c#', 'javascript', 'typescript', 'go', 'ruby', 'rust', 'swift'],
    'frameworks': ['django', 'flask', 'react', 'angular', 'vue', 'spring', 'fastapi', 'tensorflow', 'pytorch', 'spark'],
    'libraries': ['numpy', 'pandas', 'scikit-learn', 'matplotlib', 'seaborn', 'requests', 'beautifulsoup', 'sqlalchemy', 'keras'],
    'databases': ['mysql', 'postgresql', 'mongodb', 'sqlite', 'oracle', 'redis', 'cassandra', 'dynamodb'],
    'ai_ml': ['machine learning', 'deep learning', 'natural language processing', 'computer vision', 'nlp', 'data science', 'neural networks'],
    'cloud': ['aws', 'azure', 'google cloud', 'gcp', 'docker', 'kubernetes', 'terraform'],
    'soft_skills': ['communication', 'leadership', 'teamwork', 'problem solving', 'adaptability', 'time management', 'critical thinking']
}


def normalize_text(text: str) -> str:
    return re.sub(r'[^a-zA-Z0-9\s]+', ' ', text).lower()


def extract_skills(text: str) -> Dict[str, list]:
    cleaned_text = normalize_text(text)
    results = defaultdict(list)

    for category, values in SKILL_CATEGORIES.items():
        for skill in values:
            if skill in cleaned_text:
                results[category].append(skill)

    if not any(results.values()):
        doc = nlp(text)
        tokens = {token.lemma_.lower() for token in doc if not token.is_stop and token.is_alpha}
        for category, values in SKILL_CATEGORIES.items():
            matched = [skill for skill in values if skill.lower() in tokens or skill.lower() in cleaned_text]
            results[category].extend(matched)

    return {category: sorted(set(skills)) for category, skills in results.items()}
