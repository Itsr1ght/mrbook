from django.shortcuts import render


def index(request):
    """Serve the Preact app; client-side routes are handled in the browser."""
    return render(request, "index.html")
