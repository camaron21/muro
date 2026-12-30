from django.contrib import admin
from django.urls import path
from recados import views

urlpatterns = [
    path("", views.inicio, name="inicio"),
    path("api/recados/", views.crear_recado, name="crear_recado"),
    path("admin/", admin.site.urls),
]
