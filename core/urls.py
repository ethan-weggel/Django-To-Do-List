from django.urls import path
from .views import index, addEntry, deleteEntry, getEntries

urlpatterns = [
    path("", index, name="index"),
    path("entries/add/", addEntry, name="addEntry"),
    path("entries/getEntries/", getEntries, name="getEntries"),

    path("entries/delete/<int:pk>/", deleteEntry, name="deleteEntryById"),
    path("entries/delete/", deleteEntry, name="deleteEntry"),
]
