# Database Design

AglaStep AI uses MongoDB with 14 primary collections/schemas:

1. **User**: Authentication credentials, role, status.
2. **CandidateProfile**: User ID reference, experience level, summary, ratings.
3. **Resume**: File metadata, parsed text, status, user reference.
4. **Skill**: Skill taxonomy, domain, category.
5. **Company**: Target company profiles, interview focus areas.
6. **Role**: Job roles, required competencies, target skills.
7. **Question**: Question text, domain, difficulty, competency tags.
8. **Assessment**: Assessment metadata, domain, target role reference.
9. **AssessmentAttempt**: Candidate performance on assessments.
10. **InterviewSession**: Real-time or mock interview sessions.
11. **InterviewAnswer**: Candidate answers, score, feedback per question.
12. **PerformanceRecord**: Aggregated domain performance metrics over time.
13. **Recommendation**: Generated action recommendations (topics to study/practice).
14. **PreparationPlan**: Personalized preparation roadmap, milestones, and step sequence.
