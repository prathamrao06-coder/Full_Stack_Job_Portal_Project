from django.urls import path

from .views import (
    ApplyJobView,
    ChatbotView,
    DashboardView,
    JobDetailView,
    JobListCreateView,
    JobSearchView,
    ToggleSavedJobView,
)

urlpatterns = [
    path("jobs", JobListCreateView.as_view(), name="jobs"),
    path("jobs/search", JobSearchView.as_view(), name="jobs-search"),
    path("jobs/<int:pk>", JobDetailView.as_view(), name="job-detail"),
    path("jobs/<int:pk>/apply", ApplyJobView.as_view(), name="job-apply"),
    path("jobs/<int:pk>/save", ToggleSavedJobView.as_view(), name="job-save"),
    path("dashboard", DashboardView.as_view(), name="dashboard"),
    path("chatbot/", ChatbotView.as_view(), name="chatbot"),
]

