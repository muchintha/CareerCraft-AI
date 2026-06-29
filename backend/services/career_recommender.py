from typing import List, Dict

CAREER_TEMPLATES = [
    {
        'career_name': 'Software Engineer',
        'skills': ['python', 'java', 'c++', 'algorithms', 'software development', 'system design', 'git'],
        'salary_range': '$80k - $140k',
        'resources': ['https://www.freecodecamp.org', 'https://leetcode.com', 'https://github.com']
    },
    {
        'career_name': 'Web Developer',
        'skills': ['html', 'css', 'javascript', 'react', 'angular', 'vue', 'frontend'],
        'salary_range': '$60k - $120k',
        'resources': ['https://developer.mozilla.org', 'https://www.freecodecamp.org', 'https://frontendmasters.com']
    },
    {
        'career_name': 'Python Developer',
        'skills': ['python', 'django', 'flask', 'fastapi', 'sqlalchemy', 'automation'],
        'salary_range': '$70k - $130k',
        'resources': ['https://realpython.com', 'https://docs.python.org/3/', 'https://pypi.org']
    },
    {
        'career_name': 'Data Analyst',
        'skills': ['excel', 'sql', 'power bi', 'tableau', 'pandas', 'data analysis', 'statistics'],
        'salary_range': '$60k - $110k',
        'resources': ['https://www.coursera.org', 'https://www.datacamp.com', 'https://www.kaggle.com']
    },
    {
        'career_name': 'Machine Learning Engineer',
        'skills': ['machine learning', 'tensorflow', 'pytorch', 'scikit-learn', 'data science', 'python'],
        'salary_range': '$100k - $170k',
        'resources': ['https://www.fast.ai', 'https://www.coursera.org', 'https://www.tensorflow.org']
    },
    {
        'career_name': 'AI Engineer',
        'skills': ['artificial intelligence', 'deep learning', 'nlp', 'computer vision', 'python'],
        'salary_range': '$110k - $180k',
        'resources': ['https://www.deeplearning.ai', 'https://paperswithcode.com', 'https://www.analyticsvidhya.com']
    },
    {
        'career_name': 'Cloud Engineer',
        'skills': ['aws', 'azure', 'google cloud', 'docker', 'kubernetes', 'terraform'],
        'salary_range': '$90k - $160k',
        'resources': ['https://aws.amazon.com/training', 'https://azure.microsoft.com/learn', 'https://cloud.google.com/training']
    },
    {
        'career_name': 'Backend Developer',
        'skills': ['python', 'django', 'flask', 'sql', 'api development', 'database'],
        'salary_range': '$75k - $140k',
        'resources': ['https://realpython.com', 'https://www.djangoproject.com', 'https://flask.palletsprojects.com']
    }
]


def recommend_careers(skills: List[str]) -> List[Dict[str, object]]:
    normalized = {skill.lower() for skill in skills if isinstance(skill, str)}
    recommendations = []

    for career in CAREER_TEMPLATES:
        required = {skill.lower() for skill in career['skills']}
        match_count = len(normalized.intersection(required))
        match_percentage = round((match_count / max(len(required), 1)) * 100, 1)
        recommendations.append({
            'career_name': career['career_name'],
            'matching_percentage': match_percentage,
            'salary_range': career['salary_range'],
            'required_skills': career['skills'],
            'learning_resources': career['resources'],
            'matched_skills': sorted(list(normalized.intersection(required)))
        })

    recommendations.sort(key=lambda item: item['matching_percentage'], reverse=True)
    return recommendations
