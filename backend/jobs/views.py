from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import generics, status, views
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response

from .models import Application, Job, SavedJob
from .serializers import ApplicationSerializer, JobSerializer, SavedJobSerializer


class JobListCreateView(generics.ListCreateAPIView):
    queryset = Job.objects.all().order_by("-created_at")
    serializer_class = JobSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated()]
        return [AllowAny()]

    def get_queryset(self):
        qs = super().get_queryset()
        q = self.request.query_params.get("q", "").strip()
        location = self.request.query_params.get("location", "").strip()
        job_type = self.request.query_params.get("job_type", "").strip()
        experience = self.request.query_params.get("experience", "").strip()
        salary_range = self.request.query_params.get("salary_range", "").strip()

        if q:
            qs = qs.filter(
                Q(title__icontains=q) | Q(company__icontains=q) | Q(location__icontains=q)
            )
        if location:
            qs = qs.filter(location__icontains=location)
        if job_type:
            qs = qs.filter(job_type__icontains=job_type)
        if experience:
            qs = qs.filter(experience__icontains=experience)
        if salary_range:
            qs = qs.filter(salary__icontains=salary_range)
        return qs


class JobSearchView(generics.ListAPIView):
    serializer_class = JobSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        q = self.request.query_params.get("q", "").strip()
        qs = Job.objects.all().order_by("-created_at")
        if not q:
            return qs.none()
        return qs.filter(Q(title__icontains=q) | Q(company__icontains=q) | Q(location__icontains=q))


class JobDetailView(generics.RetrieveAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    permission_classes = [AllowAny]


class ApplyJobView(views.APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        job = get_object_or_404(Job, pk=pk)
        resume_file = request.FILES.get("resume")
        if not resume_file:
            return Response({"detail": "Resume file is required."}, status=status.HTTP_400_BAD_REQUEST)

        application, created = Application.objects.get_or_create(
            user=request.user,
            job=job,
            defaults={"resume": resume_file, "application_status": "submitted"},
        )
        if not created:
            application.resume = resume_file
            application.application_status = "submitted"
            application.save()

        serializer = ApplicationSerializer(application)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ToggleSavedJobView(views.APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        job = get_object_or_404(Job, pk=pk)
        existing = SavedJob.objects.filter(user=request.user, job=job).first()
        if existing:
            existing.delete()
            return Response({"saved": False})
        SavedJob.objects.create(user=request.user, job=job)
        return Response({"saved": True})


class DashboardView(views.APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        applications = Application.objects.filter(user=request.user).select_related("job")
        saved = SavedJob.objects.filter(user=request.user).select_related("job")
        return Response(
            {
                "profile": {
                    "id": request.user.id,
                    "name": request.user.name,
                    "email": request.user.email,
                },
                "applied_jobs": ApplicationSerializer(applications, many=True).data,
                "saved_jobs": SavedJobSerializer(saved, many=True).data,
            }
        )


class ChatbotView(views.APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        message = request.data.get('message', '').lower().strip()
        if not message:
            return Response({"reply": "Please send a message!", "jobs": []}, status=status.HTTP_400_BAD_REQUEST)

        if 'job' in message:
            reply = "You can search for jobs on the Jobs page or use the search bar. Try keywords like 'python developer'!"
        elif 'apply' in message:
            reply = "To apply for a job: 1. Go to job detail 2. Click Apply 3. Upload your resume. Good luck!"
        elif any(kw in message for kw in ['python', 'developer', 'frontend', 'backend']):
            jobs = Job.objects.filter(title__icontains=message)[:5]
            jobs_data = JobSerializer(jobs, many=True).data
            reply = f"Here are top 5 jobs matching '{message}':"
            return Response({"reply": reply, "jobs": jobs_data})
        else:
            reply = "Hi! Ask about 'jobs', 'apply', or tech keywords like 'python developer', 'frontend', 'backend' for matching jobs."

        return Response({"reply": reply, "jobs": []})
