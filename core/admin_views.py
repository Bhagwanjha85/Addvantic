import os
from django.contrib import messages
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.decorators import login_required, user_passes_test
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from .models import (
    AboutContent,
    ContactInquiry,
    HomeSolutionShowcase,
    PortfolioProject,
    ProjectStage,
    ServiceItem,
    Testimonial,
)


def _is_staff(user):
    return user.is_authenticated and user.is_staff


def admin_login(request):
    if _is_staff(request.user):
        return redirect("viswik_admin")

    # Ensure Render env-configured admin user exists on first login attempt
    env_user = os.environ.get("ADMIN_USERNAME", "").strip()
    env_pass = os.environ.get("ADMIN_PASSWORD", "").strip()
    if env_user and env_pass:
        User = get_user_model()
        u, _ = User.objects.get_or_create(
            username=env_user,
            defaults={"email": "contact@viswik.in", "is_staff": True, "is_superuser": True},
        )
        if not u.is_staff or not u.check_password(env_pass):
            u.is_staff = True
            u.is_superuser = True
            u.set_password(env_pass)
            u.save()

    if request.method == "POST":
        username = (request.POST.get("username") or "").strip()
        password = request.POST.get("password") or ""
        user = authenticate(request, username=username, password=password)
        if user is not None and user.is_staff:
            login(request, user)
            return redirect("viswik_admin")
        messages.error(request, "Invalid username or password, or account lacks staff access.")

    return render(request, "admin_panel/login.html")


@require_POST
def admin_logout(request):
    logout(request)
    return redirect("viswik_admin_login")


@login_required
@user_passes_test(_is_staff)
def admin_dashboard(request):
    tab = request.GET.get("tab", "inquiries")

    if request.method == "POST":
        action = request.POST.get("action")

        if action == "add_testimonial":
            Testimonial.objects.create(
                name=request.POST.get("name", "").strip(),
                occupation=request.POST.get("occupation", "").strip(),
                initials=(request.POST.get("initials", "VW").strip() or "VW")[:4].upper(),
                rating=request.POST.get("rating", "5.0").strip() or "5.0",
                quote=request.POST.get("quote", "").strip(),
                image_file=request.FILES.get("image_file"),
                video_file=request.FILES.get("video_file"),
                is_active=True,
            )
            messages.success(request, "Testimonial added successfully.")
            return redirect("/admin/?tab=testimonials")

        if action == "add_portfolio":
            PortfolioProject.objects.create(
                sequence_label=request.POST.get("sequence_label", "PROJECT").strip(),
                title=request.POST.get("title", "").strip(),
                summary=request.POST.get("summary", "").strip(),
                client_type=request.POST.get("client_type", "Client").strip(),
                deliverables=request.POST.get("deliverables", "Web App").strip(),
                category=request.POST.get("category", "software"),
                sector_tag=request.POST.get("sector_tag", "Software").strip(),
                image_file=request.FILES.get("image_file"),
                video_file=request.FILES.get("video_file"),
            )
            messages.success(request, "Portfolio item added successfully.")
            return redirect("/admin/?tab=portfolio")

        if action == "add_showcase":
            HomeSolutionShowcase.objects.create(
                title=request.POST.get("title", "").strip(),
                description=request.POST.get("description", "").strip(),
                highlight_points=request.POST.get("highlight_points", "").strip(),
                image_file=request.FILES.get("image_file"),
            )
            messages.success(request, "Home showcase item added successfully.")
            return redirect("/admin/?tab=showcase")

        if action == "add_service":
            ServiceItem.objects.create(
                badge_label=request.POST.get("badge_label", "").strip(),
                title=request.POST.get("title", "").strip(),
                description=request.POST.get("description", "").strip(),
                features=request.POST.get("features", "").strip(),
                tag_primary=request.POST.get("tag_primary", "").strip(),
                tag_secondary=request.POST.get("tag_secondary", "").strip(),
            )
            messages.success(request, "Service added successfully.")
            return redirect("/admin/?tab=services")

        if action == "add_stage":
            ProjectStage.objects.create(
                stage_number=int(request.POST.get("stage_number") or 1),
                title=request.POST.get("title", "").strip(),
                description=request.POST.get("description", "").strip(),
            )
            messages.success(request, "Project stage saved.")
            return redirect("/admin/?tab=stages")

        if action == "save_about":
            about_obj = AboutContent.objects.first() or AboutContent()
            about_obj.heading = request.POST.get("heading", "").strip()
            about_obj.paragraph_1 = request.POST.get("paragraph_1", "").strip()
            about_obj.paragraph_2 = request.POST.get("paragraph_2", "").strip()
            about_obj.save()
            messages.success(request, "About page content updated.")
            return redirect("/admin/?tab=about")

    context = {
        "tab": tab,
        "inquiries": ContactInquiry.objects.all(),
        "testimonials": Testimonial.objects.all(),
        "portfolio_items": PortfolioProject.objects.all(),
        "showcases": HomeSolutionShowcase.objects.all(),
        "services": ServiceItem.objects.all(),
        "stages": ProjectStage.objects.all(),
        "about_obj": AboutContent.objects.first(),
    }
    return render(request, "admin_panel/dashboard.html", context)


@login_required
@user_passes_test(_is_staff)
@require_POST
def admin_delete_item(request, model_name, pk):
    model_map = {
        "inquiry": (ContactInquiry, "inquiries"),
        "testimonial": (Testimonial, "testimonials"),
        "portfolio": (PortfolioProject, "portfolio"),
        "showcase": (HomeSolutionShowcase, "showcase"),
        "service": (ServiceItem, "services"),
        "stage": (ProjectStage, "stages"),
    }
    entry = model_map.get(model_name)
    if entry:
        model_cls, tab = entry
        obj = get_object_or_404(model_cls, pk=pk)
        obj.delete()
        messages.success(request, "Item deleted.")
        return redirect(f"/admin/?tab={tab}")
    return redirect("viswik_admin")


@login_required
@user_passes_test(_is_staff)
@require_POST
def admin_toggle_inquiry(request, pk):
    inquiry = get_object_or_404(ContactInquiry, pk=pk)
    inquiry.is_reviewed = not inquiry.is_reviewed
    inquiry.save()
    return redirect("/admin/?tab=inquiries")
