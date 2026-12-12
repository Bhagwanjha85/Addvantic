from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="ContactInquiry",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("full_name", models.CharField(max_length=120)),
                ("email", models.EmailField(max_length=254)),
                ("phone", models.CharField(blank=True, max_length=40)),
                (
                    "client_type",
                    models.CharField(
                        choices=[
                            ("Student", "Student / Academic Learner"),
                            ("Business / Organization", "Business / Organization"),
                            ("Working Professional", "Working Professional"),
                            ("Government / Semi-Gov", "Government / Semi-Government Body"),
                            ("Research Team", "Research / R&D Team"),
                        ],
                        default="Student",
                        max_length=60,
                    ),
                ),
                (
                    "solution_type",
                    models.CharField(
                        choices=[
                            ("Website", "Website / Web Portal"),
                            ("Custom Software / Application", "Custom Software / Mobile or Desktop App"),
                            ("Hardware / Robotics / IoT", "Hardware / Robotics / IoT System"),
                            ("Both Software and Hardware", "Both Software & Hardware Combined"),
                            ("Consultation / Upgrade", "Consultation / Upgrade Existing System"),
                        ],
                        default="Website",
                        max_length=80,
                    ),
                ),
                (
                    "field_sector",
                    models.CharField(
                        choices=[
                            ("Education", "Education"),
                            ("Business", "Business"),
                            ("IT", "IT"),
                            ("E-commerce", "E-commerce"),
                            ("Manufacturing", "Manufacturing"),
                            ("Healthcare", "Healthcare"),
                            ("Telecom", "Telecom"),
                            ("Government / Semi-government", "Government / Semi-government"),
                            ("Robotics", "Robotics"),
                            ("Automation", "Automation"),
                            ("Research", "Research"),
                            ("Other", "Other Field"),
                        ],
                        default="Education",
                        max_length=60,
                    ),
                ),
                ("project_details", models.TextField()),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("is_reviewed", models.BooleanField(default=False)),
            ],
            options={
                "verbose_name_plural": "Contact Inquiries",
                "ordering": ["-created_at"],
            },
        ),
        migrations.CreateModel(
            name="OngoingProject",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("code", models.CharField(help_text="Example: #PRJ-01", max_length=20)),
                ("title", models.CharField(max_length=160)),
                ("summary", models.CharField(max_length=240)),
                ("field_category", models.CharField(max_length=100)),
                ("solution_type", models.CharField(max_length=80)),
                ("current_stage", models.CharField(max_length=100)),
                ("progress_percent", models.PositiveSmallIntegerField(default=50)),
                ("display_order", models.PositiveIntegerField(default=1)),
            ],
            options={
                "ordering": ["display_order", "id"],
            },
        ),
        migrations.CreateModel(
            name="PortfolioProject",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("sequence_label", models.CharField(help_text="Example: 01 / E-COMMERCE", max_length=40)),
                ("title", models.CharField(max_length=160)),
                ("summary", models.TextField()),
                ("client_type", models.CharField(max_length=120)),
                ("deliverables", models.CharField(max_length=160)),
                (
                    "category",
                    models.CharField(
                        choices=[
                            ("software", "Software & Web"),
                            ("hardware", "Hardware & Robotics"),
                            ("both", "Software + Hardware"),
                        ],
                        default="software",
                        max_length=20,
                    ),
                ),
                ("sector_tag", models.CharField(max_length=60)),
                ("display_order", models.PositiveIntegerField(default=1)),
            ],
            options={
                "ordering": ["display_order", "id"],
            },
        ),
    ]
