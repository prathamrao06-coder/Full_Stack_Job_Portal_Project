from django.contrib import admin

from .models import Application, Job


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "company", "location", "job_type", "experience", "created_at")
    search_fields = ("title", "company", "location", "job_type", "experience")
    list_filter = ("job_type", "experience", "location")


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "job", "created_at")
    search_fields = ("user__email", "job__title", "job__company")
from django.contrib import admin

# Register your models here.
