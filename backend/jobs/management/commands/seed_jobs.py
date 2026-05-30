import random

from django.core.management.base import BaseCommand

from jobs.models import Job


class Command(BaseCommand):
    help = "Seed 50 dummy jobs into the database if <50 exist."

    def handle(self, *args, **options):
        if Job.objects.count() >= 50:
            self.stdout.write(self.style.WARNING("50+ jobs already exist. Skipping seed."))
            return

        titles = [
            "Frontend Developer", "Backend Developer", "Python Developer", "DevOps Engineer",
            "UI/UX Designer", "Data Analyst", "Full Stack Developer", "Mobile App Developer",
            "QA Engineer", "AI Engineer"
        ]
        companies = ["Google", "Amazon", "Microsoft", "Infosys", "TCS", "Wipro", "Flipkart", "Adobe", "Accenture", "Zoho"]
        locations = ["Remote", "Bangalore", "Hyderabad", "Pune", "Mumbai", "Delhi"]
        job_types = ["Full-time", "Full-time Remote", "Hybrid", "Contract"]
        experiences = ["0-2 Yrs", "2-5 Yrs", "5-8 Yrs", "8+ Yrs"]
        salaries = ["5-8 LPA", "8-12 LPA", "12-18 LPA", "18-25 LPA"]
        skills_map = {
            "Frontend Developer": "React, JavaScript, Tailwind, Vite",
            "Backend Developer": "Django, DRF, Python, PostgreSQL",
            "Python Developer": "Python, FastAPI, Celery, Redis",
            "DevOps Engineer": "Docker, Kubernetes, AWS, CI/CD",
            "UI/UX Designer": "Figma, Adobe XD, User Research",
            "Data Analyst": "SQL, Python, Power BI, Excel",
            "Full Stack Developer": "MERN, Next.js, Node.js, MongoDB",
            "Mobile App Developer": "React Native, Flutter, Swift",
            "QA Engineer": "Selenium, Postman, Cypress",
            "AI Engineer": "TensorFlow, PyTorch, NLP, Computer Vision",
        }

        created = 0
        target = 50
        for i in range(target):
            self.stdout.write(f"Creating job {i+1}...")
            try:
                title = random.choice(titles)
                company = random.choice(companies)
                location = random.choice(locations)
                job_type = random.choice(job_types)
                experience = random.choice(experiences)
                salary = random.choice(salaries)
                description = (
                    f"Join {company} as {title} in {location}. {job_type}, {experience} experience. "
                    f"Salary: {salary}. Build scalable applications, collaborate with cross-functional teams. "
                    f"Requirements: {skills_map.get(title, 'Strong problem-solving skills')}. Apply now!"
                )
                skills = skills_map.get(title, "Teamwork, Communication")

                Job.objects.create(
                    title=title,
                    company=company,
                    location=location,
                    salary=salary,
                    description=description,
                    job_type=job_type,
                    experience=experience,
                    skills=skills,
                )
                created += 1
            except Exception as e:
                self.stdout.write(self.style.ERROR(f"Failed to create job {i+1}: {str(e)}"))

        total_jobs = Job.objects.count()
        self.stdout.write(self.style.SUCCESS(f"Created 50 jobs successfully.\\nTotal jobs in DB: {total_jobs}"))

