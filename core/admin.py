from django.contrib import admin
from .models import (
    AboutContent,
    ContactInquiry,
    HomeSolutionShowcase,
    OngoingProject,
    PortfolioProject,
    ProjectStage,
    ServiceItem,
    Testimonial,
)


@admin.register(PortfolioProject)
class PortfolioProjectAdmin(admin.ModelAdmin):
    list_display = ("sequence_label", "title", "category", "sector_tag", "display_order")
    list_filter = ("category",)
    search_fields = ("title", "summary", "sector_tag")
    ordering = ("display_order", "id")


@admin.register(OngoingProject)
class OngoingProjectAdmin(admin.ModelAdmin):
    list_display = ("code", "title", "field_category", "solution_type", "current_stage", "progress_percent")
    search_fields = ("code", "title", "field_category")
    ordering = ("display_order", "id")


@admin.register(ContactInquiry)
class ContactInquiryAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "client_type", "solution_type", "field_sector", "created_at", "is_reviewed")
    list_filter = ("client_type", "solution_type", "field_sector", "is_reviewed")
    search_fields = ("full_name", "email", "project_details")
    readonly_fields = ("created_at",)


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("name", "occupation", "rating", "display_order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("name", "occupation", "quote")
    ordering = ("display_order", "id")


@admin.register(HomeSolutionShowcase)
class HomeSolutionShowcaseAdmin(admin.ModelAdmin):
    list_display = ("title", "image_url", "display_order")
    search_fields = ("title", "description")
    ordering = ("display_order", "id")


@admin.register(ServiceItem)
class ServiceItemAdmin(admin.ModelAdmin):
    list_display = ("title", "badge_label", "display_order")
    search_fields = ("title", "description")
    ordering = ("display_order", "id")


@admin.register(ProjectStage)
class ProjectStageAdmin(admin.ModelAdmin):
    list_display = ("stage_number", "title")
    ordering = ("stage_number", "id")


@admin.register(AboutContent)
class AboutContentAdmin(admin.ModelAdmin):
    list_display = ("heading", "updated_at")
