# Forge & Field — Django Business Website

A clean, professional multi-page web application built with **Django, HTML, CSS, and JavaScript** in a **White, Black, and Light Land Brown** palette with **zero border radius** and **minimal functional transitions**.

## Pages Included
1. **Home** (`/`)
2. **About Us** (`/about/`)
3. **Our Services** (`/services/`)
4. **Industries** (`/industries/`) — Education, Business, IT, E-commerce, Manufacturing, Healthcare, Telecom, Government & Semi-government, Robotics, Automation, Research
5. **Portfolio** (`/portfolio/`) — Dynamic database-backed showcase with JavaScript category filtering
6. **Projects I Am Working On** (`/projects/`) — Active build progress table
7. **Clients** (`/clients/`)
8. **Process & FAQ** (`/process/`)
9. **Contact Us** (`/contact/`) — Server-validated Django form saving client inquiries to SQLite

## Quick Start (Windows PowerShell)

```powershell
# 1. Create and activate a virtual environment (recommended)
python -m venv venv
.\venv\Scripts\Activate.ps1

# 2. Install Django
pip install -r requirements.txt

# 3. Run database migrations
python manage.py migrate

# 4. Seed initial Portfolio & Ongoing Projects data
python manage.py seed_data

# 5. (Optional) Create an admin user to manage projects & view inquiries
python manage.py createsuperuser

# 6. Start the development server
python manage.py runserver
```

Then open `http://127.0.0.1:8000/` in your browser (and `http://127.0.0.1:8000/admin/` for the Django Admin panel).
