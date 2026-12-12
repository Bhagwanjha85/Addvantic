from django.core.management.base import BaseCommand
from core.models import OngoingProject, PortfolioProject
from core.views import DEFAULT_ONGOING_PROJECTS, DEFAULT_PORTFOLIO_ITEMS


class Command(BaseCommand):
    help = "Populate initial sample Portfolio and Ongoing Projects into the SQLite database."

    def handle(self, *args, **options):
        if PortfolioProject.objects.exists():
            self.stdout.write("PortfolioProject records already exist; skipping portfolio seed.")
        else:
            for idx, item in enumerate(DEFAULT_PORTFOLIO_ITEMS, start=1):
                PortfolioProject.objects.create(display_order=idx, **item)
            self.stdout.write(
                self.style.SUCCESS(f"Created {len(DEFAULT_PORTFOLIO_ITEMS)} portfolio projects.")
            )

        if OngoingProject.objects.exists():
            self.stdout.write("OngoingProject records already exist; skipping ongoing projects seed.")
        else:
            for idx, prj in enumerate(DEFAULT_ONGOING_PROJECTS, start=1):
                OngoingProject.objects.create(display_order=idx, **prj)
            self.stdout.write(
                self.style.SUCCESS(f"Created {len(DEFAULT_ONGOING_PROJECTS)} ongoing projects.")
            )
