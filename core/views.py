from django.shortcuts import render, HttpResponse
import datetime as dt

def index(request):
    return render(request, "html/index.html", {"date": dt.date.today()})

def getEntries(request):
    return HttpResponse("Not implemented")

def addEntry(request):
    return HttpResponse("Not implemented")

def deleteEntry(request):
    return HttpResponse("Not implemented")