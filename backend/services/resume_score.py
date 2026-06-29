import re
from typing import List, Dict

EDUCATION_KEYWORDS = ['bachelor', 'master', 'phd', 'mba', 'bs', 'ms', 'ba', 'degree']
EXPERIENCE_KEYWORDS = ['years experience', 'experience', 'intern', 'worked as', 'project', 'developed', 'managed']
PROJECT_KEYWORDS = ['project', 'developed', 'built', 'designed', 'launched']
CERTIFICATION_KEYWORDS = ['certified', 'certificate', 'certification']


def compute_section_score(text: str, keywords: List[str], max_score: int) -> int:
    matches = 0
    for keyword in keywords:
        if keyword in text:
            matches += 1
    return min(max_score, int((matches / len(keywords)) * max_score))


def score_resume(text: str, skills: List[str]) -> Dict[str, object]:
    normalized_text = text.lower()
    skill_score = min(30, len(skills) * 3)
    education_score = compute_section_score(normalized_text, EDUCATION_KEYWORDS, 20)
    experience_score = compute_section_score(normalized_text, EXPERIENCE_KEYWORDS, 25)
    project_score = compute_section_score(normalized_text, PROJECT_KEYWORDS, 15)
    certification_score = compute_section_score(normalized_text, CERTIFICATION_KEYWORDS, 10)

    total_score = skill_score + education_score + experience_score + project_score + certification_score
    total_score = max(0, min(total_score, 100))

    strengths = []
    weaknesses = []
    suggestions = []

    if skill_score >= 20:
        strengths.append('Strong technical skillset identified.')
    else:
        weaknesses.append('Technical skills section needs improvement.')
        suggestions.append('Add specific technologies, programming languages, and tools.')

    if education_score >= 12:
        strengths.append('Education background is clearly described.')
    else:
        weaknesses.append('Education details are limited.')
        suggestions.append('Include degree names, institutions, and graduation years.')

    if experience_score >= 15:
        strengths.append('Experience section is meaningful.')
    else:
        weaknesses.append('Experience section lacks detail.')
        suggestions.append('Highlight responsibilities, outcomes, and measurable achievements.')

    if project_score >= 8:
        strengths.append('Project experience is present.')
    else:
        weaknesses.append('Projects are not clearly described.')
        suggestions.append('Describe key projects with technologies used and impact.')

    if certification_score >= 5:
        strengths.append('Certifications enhance credibility.')
    else:
        suggestions.append('Add certifications or relevant online course completions.')

    if not skills:
        weaknesses.append('No skills detected from text.')
        suggestions.append('Add a dedicated skills section with keywords relevant to your target career.')

    if total_score >= 85:
        suggestions.append('Resume is strong; consider tailoring for specific roles and companies.')
    elif total_score >= 60:
        suggestions.append('Refine wording and add measurable achievements to improve the score.')
    else:
        suggestions.append('Improve structure, emphasize skills, and add more project or experience details.')

    return {
        'resume_score': total_score,
        'details': {
            'skills': skill_score,
            'education': education_score,
            'experience': experience_score,
            'projects': project_score,
            'certifications': certification_score,
        },
        'strengths': strengths,
        'weaknesses': weaknesses,
        'suggestions': suggestions,
    }
