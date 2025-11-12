from django.shortcuts import render, HttpResponse, get_object_or_404
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import datetime as dt
from .models import ToDoListEntry
import json

def index(request):
    return render(request, "html/index.html", {"date": dt.date.today()})

@csrf_exempt
def getEntries(request):
    entries = list(ToDoListEntry.objects.values("id", "title").order_by("id"))

    return JsonResponse({"ok": True, "payload": [*entries]})

@csrf_exempt
def addEntry(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST only"}, status=405)

    title = request.POST.get("title")
    if title is None and request.content_type == "application/json":
        try:
            body = json.loads(request.body or b"{}")
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)
        title = body.get("title")

    new_entry = ToDoListEntry(title=title)
    try:
        new_entry.save()
        return JsonResponse({"id": new_entry.id, "title": new_entry.title}, status=201)
    except Exception as e:
        print(e)
        return JsonResponse({"error": "Cannot save entry to database"}, status=500)

@csrf_exempt
def deleteEntry(request, pk: int | None = None):
    """
    Delete by primary key.
    - Prefer /entries/delete/<int:pk>/ (URL param)
    - Fallback to body: form 'id' or JSON {'id': N}
    """
    if request.method != "POST":
        return JsonResponse({"error": "POST only"}, status=405)

    if pk is None:
        id_value = request.POST.get("id")
        if id_value is None and request.content_type.startswith("application/json"):
            try:
                body = json.loads(request.body or b"{}")
            except json.JSONDecodeError:
                return JsonResponse({"error": "Invalid JSON"}, status=400)
            id_value = body.get("id")

        if id_value is None:
            return JsonResponse({"error": "Missing field 'id'"}, status=400)

        try:
            pk = int(id_value)
        except (TypeError, ValueError):
            return JsonResponse({"error": "Field 'id' must be an integer"}, status=400)

    entry = get_object_or_404(ToDoListEntry, pk=pk)
    entry.delete()
    return JsonResponse({"msg": f"Deleted id={pk}"}, status=200)