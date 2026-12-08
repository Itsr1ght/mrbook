from django.conf import settings


def frontend_dev_server(request):
    return {"vite_dev_server_url": settings.VITE_DEV_SERVER_URL}
