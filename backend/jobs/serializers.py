from rest_framework import serializers

from .models import Application, Job, SavedJob


class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = (
            "id",
            "title",
            "company",
            "location",
            "salary",
            "description",
            "job_type",
            "experience",
            "skills",
            "created_at",
        )


class ApplicationSerializer(serializers.ModelSerializer):
    job = JobSerializer(read_only=True)

    class Meta:
        model = Application
        fields = ("id", "job", "application_status", "resume", "created_at")


class SavedJobSerializer(serializers.ModelSerializer):
    job = JobSerializer(read_only=True)

    class Meta:
        model = SavedJob
        fields = ("id", "job", "created_at")
