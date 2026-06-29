from typing import List

CAREER_PROFILES = [
    {
        'title': 'Data Scientist',
        'description': 'Analyze data and build predictive models using machine learning.',
        'required_skills': ['python', 'machine learning', 'data analysis', 'statistics'],
        'growth': 'High',
        'salary_range': '$90k - $150k',
    },
    {
        'title': 'Software Engineer',
        'description': 'Design and implement scalable applications and systems.',
        'required_skills': ['programming', 'software development', 'algorithms', 'systems design'],
        'growth': 'High',
        'salary_range': '$85k - $140k',
    },
    {
        'title': 'Product Manager',
        'description': 'Lead product strategy, roadmap, and cross-functional execution.',
        'required_skills': ['product management', 'communication', 'strategy', 'user research'],
        'growth': 'Medium',
        'salary_range': '$100k - $160k',
    },
    {
        'title': 'AI/ML Engineer',
        'description': 'Build AI products with natural language processing and deep learning.',
        'required_skills': ['machine learning', 'deep learning', 'nlp', 'python'],
        'growth': 'Very High',
        'salary_range': '$110k - $170k',
    },
]


def recommend_careers(skills: List[str]) -> List[dict]:
    normalized_skills = {skill.lower() for skill in skills}
    scored = []

    for career in CAREER_PROFILES:
        match_count = len(normalized_skills.intersection({skill.lower() for skill in career['required_skills']}))
        score = match_count / max(len(career['required_skills']), 1)
        scored.append({
            'career': career['title'],
            'description': career['description'],
            'salary_range': career['salary_range'],
            'growth': career['growth'],
            'match_score': round(score, 2),
            'matched_skills': list(normalized_skills.intersection({skill.lower() for skill in career['required_skills']})),
        })

    scored.sort(key=lambda item: item['match_score'], reverse=True)
    return scored
