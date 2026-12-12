import re
from django import forms
from .models import ContactInquiry


def _reject_unsafe_text(value, field_label="Input"):
    """Reject script/HTML injection patterns in user-submitted text."""
    text = (value or "").strip()
    if re.search(r"<\s*script|javascript:|onerror\s*=|onload\s*=", text, re.IGNORECASE):
        raise forms.ValidationError(f"{field_label} contains disallowed characters.")
    return text


class QuickHomeInquiryForm(forms.ModelForm):
    """Compact Get Started form shown on the Home page hero card."""

    class Meta:
        model = ContactInquiry
        fields = ["full_name", "email", "phone", "solution_type"]
        widgets = {
            "full_name": forms.TextInput(
                attrs={
                    "class": "hero-form-input",
                    "placeholder": "Your Name *",
                    "id": "homeFullName",
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "class": "hero-form-input",
                    "placeholder": "Your Email *",
                    "id": "homeEmail",
                }
            ),
            "phone": forms.TextInput(
                attrs={
                    "class": "hero-form-input",
                    "placeholder": "Your Mobile No *",
                    "id": "homePhone",
                    "required": "required",
                }
            ),
            "solution_type": forms.Select(
                attrs={
                    "class": "hero-form-input",
                    "id": "homeSolutionType",
                }
            ),
        }

    def clean_full_name(self):
        return _reject_unsafe_text(self.cleaned_data.get("full_name"), "Name")

    def clean_phone(self):
        phone = (self.cleaned_data.get("phone") or "").strip()
        if not phone:
            raise forms.ValidationError("Please enter your mobile number.")
        if not re.match(r"^[0-9+\-\s()]{7,20}$", phone):
            raise forms.ValidationError("Please enter a valid mobile number.")
        return phone


class ContactInquiryForm(forms.ModelForm):
    """Server-validated inquiry form styled to match the sharp black/white/sand/yellow UI."""

    class Meta:
        model = ContactInquiry
        fields = [
            "full_name",
            "email",
            "phone",
            "client_type",
            "solution_type",
            "field_sector",
            "project_details",
        ]
        widgets = {
            "full_name": forms.TextInput(
                attrs={
                    "class": "form-control",
                    "placeholder": "Enter your full name",
                    "id": "fullName",
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "class": "form-control",
                    "placeholder": "you@example.com",
                    "id": "email",
                }
            ),
            "phone": forms.TextInput(
                attrs={
                    "class": "form-control",
                    "placeholder": "+91 00000 00000",
                    "id": "phone",
                }
            ),
            "client_type": forms.Select(
                attrs={"class": "form-control", "id": "clientType"}
            ),
            "solution_type": forms.Select(
                attrs={"class": "form-control", "id": "solutionType"}
            ),
            "field_sector": forms.Select(
                attrs={"class": "form-control", "id": "fieldSector"}
            ),
            "project_details": forms.Textarea(
                attrs={
                    "class": "form-control",
                    "placeholder": "Briefly describe what you want to build, key features, and your expected timeline.",
                    "id": "projectDetails",
                }
            ),
        }
        labels = {
            "full_name": "Your Full Name *",
            "email": "Email Address *",
            "phone": "Phone / WhatsApp (Optional)",
            "client_type": "You Are A:",
            "solution_type": "What Do You Need?",
            "field_sector": "Industry / Field",
            "project_details": "Project Details & Goals *",
        }

    def clean_full_name(self):
        return _reject_unsafe_text(self.cleaned_data.get("full_name"), "Name")

    def clean_project_details(self):
        return _reject_unsafe_text(self.cleaned_data.get("project_details"), "Project details")
